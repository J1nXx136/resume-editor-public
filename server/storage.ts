import { constants } from "node:fs";
import { access, copyFile, mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { basename, dirname, extname, join } from "node:path";

const BACKUP_LIMIT = 20;

const fileExists = async (path: string) => {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
};

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const backupNameFor = (resumePath: string, counter?: number) => {
  const extension = extname(resumePath) || ".json";
  const base = basename(resumePath, extension);
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  return `${base}-${timestamp}${counter === undefined ? "" : `-${counter}`}${extension}`;
};

const backupPatternFor = (resumePath: string) => {
  const extension = extname(resumePath) || ".json";
  const base = basename(resumePath, extension);
  return new RegExp(`^${escapeRegExp(base)}-\\d{4}-\\d{2}-\\d{2}T\\d{2}-\\d{2}-\\d{2}-\\d{3}Z(?:-\\d+)?${escapeRegExp(extension)}$`);
};

const copyBackupExclusive = async (resumePath: string, backupDir: string) => {
  for (let counter = 0; counter < 1000; counter += 1) {
    const backupName = backupNameFor(resumePath, counter === 0 ? undefined : counter);
    try {
      await copyFile(resumePath, join(backupDir, backupName), constants.COPYFILE_EXCL);
      return;
    } catch (error) {
      if (typeof error === "object" && error !== null && "code" in error && error.code === "EEXIST") {
        continue;
      }
      throw error;
    }
  }

  throw new Error("Unable to create a unique resume backup filename");
};

const rotateBackups = async (resumePath: string, backupDir: string) => {
  const entries = await readdir(backupDir);
  const backupPattern = backupPatternFor(resumePath);
  const files = await Promise.all(
    entries.map(async (entry) => {
      const path = join(backupDir, entry);
      const stats = await stat(path);
      return { entry, path, mtimeMs: stats.mtimeMs, isFile: stats.isFile() };
    })
  );

  const backups = files
    .filter((file) => file.isFile && backupPattern.test(file.entry))
    .sort((a, b) => b.mtimeMs - a.mtimeMs)
    .slice(BACKUP_LIMIT);

  await Promise.all(backups.map((backup) => rm(backup.path, { force: true })));
};

export async function loadResume<T = unknown>(resumePath: string): Promise<T> {
  const json = await readFile(resumePath, "utf8");
  return JSON.parse(json) as T;
}

export async function createBackup(resumePath: string, backupDir: string): Promise<void> {
  if (!(await fileExists(resumePath))) {
    return;
  }

  await mkdir(backupDir, { recursive: true });
  await copyBackupExclusive(resumePath, backupDir);
  await rotateBackups(resumePath, backupDir);
}

export async function saveResume(resumePath: string, backupDir: string, data: unknown): Promise<void> {
  await mkdir(dirname(resumePath), { recursive: true });
  await createBackup(resumePath, backupDir);
  await writeFile(resumePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}
