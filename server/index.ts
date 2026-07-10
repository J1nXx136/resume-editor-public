import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createApp } from "./app.js";

const host = "127.0.0.1";
const port = Number(process.env.PORT ?? 4321);
const modulePath = fileURLToPath(import.meta.url);
const projectRoot = dirname(dirname(modulePath));

export const defaultServerPaths = {
  resumePath: join(projectRoot, "data", "resume.json"),
  backupDir: join(projectRoot, "data", "backups"),
  assetsDir: join(projectRoot, "data", "assets"),
  outputPath: join(projectRoot, "output", "pdf", "resume.pdf"),
  previewUrl: process.env.RESUME_PREVIEW_URL ?? "http://127.0.0.1:5173/print"
};

export function startServer() {
  const app = createApp(defaultServerPaths);
  return app.listen(port, host, () => {
    console.log(`Resume API available at http://${host}:${port}`);
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  startServer();
}
