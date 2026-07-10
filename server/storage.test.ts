import { mkdir, mkdtemp, readFile, readdir, rm, utimes, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ResumeDocument } from "../src/types/resume.js";
import { loadResume, saveResume } from "./storage.js";

const makeResume = (name: string): ResumeDocument => ({
  profile: {
    name,
    phone: "555-0100",
    email: "test@example.com",
    location: "Hangzhou",
    hometown: "Wenzhou",
    homepage: "https://example.com",
    graduationLabel: "2027"
  },
  sections: [],
  styles: {
    page: {
      widthMm: 210,
      heightMm: 297,
      marginTopMm: 16,
      marginRightMm: 17,
      marginBottomMm: 11,
      marginLeftMm: 17,
      scale: 1
    },
    fonts: {
      chinese: "SimSun",
      latin: "Arial",
      nameSizePt: 17,
      contactSizePt: 10.5,
      bodySizePt: 10.3,
      lineHeight: 1.38
    },
    portrait: {
      visible: false,
      src: "/assets/portrait.png",
      widthMm: 24,
      heightMm: 32,
      xMm: 0,
      yMm: 0,
      zoom: 1,
      objectXPercent: 50,
      objectYPercent: 50
    },
    header: {
      nameLetterSpacingEm: 0,
      contactGapMm: 4,
      labelOffsetMm: 0
    },
    heading: {
      barHeightMm: 6,
      barColor: "#eeeeee",
      accentWidthMm: 2,
      accentHeightMm: 6,
      fontSizePt: 11,
      marginBeforeMm: 3,
      marginAfterMm: 2
    },
    entry: {
      titleSizePt: 10.5,
      bodySizePt: 10.3,
      dateColumnMm: 34,
      dateRightMm: 0,
      gapMm: 1
    },
    list: {
      bullet: "*",
      indentMm: 3,
      textGapMm: 2,
      rowGapMm: 1
    },
    sectionOverrides: {}
  }
});

describe("resume storage", () => {
  const tempDirs: string[] = [];

  const makeTempDir = async () => {
    const dir = await mkdtemp(join(tmpdir(), "resume-storage-"));
    tempDirs.push(dir);
    return dir;
  };

  afterEach(async () => {
    vi.useRealTimers();
    await Promise.all(tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })));
  });

  it("loadResume loads valid resume JSON", async () => {
    const dir = await makeTempDir();
    const resumePath = join(dir, "resume.json");
    const resume = makeResume("Original Resume");
    await writeFile(resumePath, JSON.stringify(resume), "utf8");

    await expect(loadResume<ResumeDocument>(resumePath)).resolves.toEqual(resume);
  });

  it("saveResume writes new data and creates a timestamped backup when an existing file is present", async () => {
    const dir = await makeTempDir();
    const resumePath = join(dir, "nested", "resume.json");
    const backupDir = join(dir, "backups");
    const existingResume = makeResume("Before Save");
    const updatedResume = makeResume("After Save");
    await mkdir(join(dir, "nested"), { recursive: true });
    await writeFile(resumePath, JSON.stringify(existingResume), "utf8");

    await saveResume(resumePath, backupDir, updatedResume);

    await expect(loadResume<ResumeDocument>(resumePath)).resolves.toEqual(updatedResume);
    await expect(readFile(resumePath, "utf8")).resolves.toBe(`${JSON.stringify(updatedResume, null, 2)}\n`);

    const backups = await readdir(backupDir);
    expect(backups).toHaveLength(1);
    expect(backups[0]).toMatch(/^resume-\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}-\d{3}Z\.json$/);
    await expect(loadResume<ResumeDocument>(join(backupDir, backups[0]))).resolves.toEqual(existingResume);
  });

  it("saveResume writes successfully without a backup when the file does not exist", async () => {
    const dir = await makeTempDir();
    const resumePath = join(dir, "new", "resume.json");
    const backupDir = join(dir, "backups");
    const resume = makeResume("First Save");

    await expect(saveResume(resumePath, backupDir, resume)).resolves.toBeUndefined();
    await expect(loadResume<ResumeDocument>(resumePath)).resolves.toEqual(resume);
    await expect(readdir(backupDir)).rejects.toMatchObject({ code: "ENOENT" });
  });

  it("saveResume creates a unique backup instead of overwriting an existing timestamp collision", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-02-03T04:05:06.789Z"));

    const dir = await makeTempDir();
    const resumePath = join(dir, "resume.json");
    const backupDir = join(dir, "backups");
    const existingResume = makeResume("Before Collision");
    const updatedResume = makeResume("After Collision");
    const collidingBackup = join(backupDir, "resume-2026-02-03T04-05-06-789Z.json");
    const collidingBackupContents = `${JSON.stringify(makeResume("Existing Backup"), null, 2)}\n`;
    await mkdir(backupDir, { recursive: true });
    await writeFile(resumePath, JSON.stringify(existingResume), "utf8");
    await writeFile(collidingBackup, collidingBackupContents, "utf8");

    await saveResume(resumePath, backupDir, updatedResume);

    const backups = await readdir(backupDir);
    expect(backups).toHaveLength(2);
    await expect(readFile(collidingBackup, "utf8")).resolves.toBe(collidingBackupContents);
    const newBackup = backups.find((backup) => backup !== "resume-2026-02-03T04-05-06-789Z.json");
    expect(newBackup).toMatch(/^resume-2026-02-03T04-05-06-789Z-\d+\.json$/);
    await expect(loadResume<ResumeDocument>(join(backupDir, newBackup ?? ""))).resolves.toEqual(existingResume);
  });

  it("saveResume rotation keeps unrelated files in the backup directory", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-02-03T04:05:06.789Z"));

    const dir = await makeTempDir();
    const resumePath = join(dir, "resume.json");
    const backupDir = join(dir, "backups");
    const existingResume = makeResume("Before Rotation");
    const updatedResume = makeResume("After Rotation");
    const unrelatedPath = join(backupDir, "manual-note.txt");
    await mkdir(backupDir, { recursive: true });
    await writeFile(resumePath, JSON.stringify(existingResume), "utf8");
    await writeFile(unrelatedPath, "keep me", "utf8");

    for (let index = 0; index < 20; index += 1) {
      const backupPath = join(backupDir, `resume-2026-02-02T00-00-${String(index).padStart(2, "0")}-000Z.json`);
      await writeFile(backupPath, JSON.stringify(makeResume(`Backup ${index}`)), "utf8");
      await utimes(backupPath, new Date(2026, 1, 2, 0, 0, index), new Date(2026, 1, 2, 0, 0, index));
    }
    await utimes(unrelatedPath, new Date(2020, 0, 1), new Date(2020, 0, 1));

    await saveResume(resumePath, backupDir, updatedResume);

    await expect(readFile(unrelatedPath, "utf8")).resolves.toBe("keep me");
  });
});
