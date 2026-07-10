import express from "express";
import type { ResumeDocument } from "../src/types/resume.js";
import { loadResume, saveResume } from "./storage.js";
import { isResumeDocument } from "./validation.js";
import { exportResumePdf } from "./exportPdf.js";

export interface CreateAppOptions {
  resumePath: string;
  backupDir: string;
  assetsDir: string;
  outputPath?: string;
  previewUrl?: string;
}

export function createApp({ resumePath, backupDir, assetsDir, outputPath, previewUrl }: CreateAppOptions) {
  const app = express();

  app.use(express.json({ limit: "5mb" }));
  app.use("/assets", express.static(assetsDir));

  app.get("/api/resume", async (_request, response) => {
    try {
      response.json(await loadResume<ResumeDocument>(resumePath));
    } catch (error) {
      response.status(500).json({ error: error instanceof Error ? error.message : String(error) });
    }
  });

  app.put("/api/resume", async (request, response) => {
    try {
      if (!isResumeDocument(request.body)) {
        response.status(400).json({ error: "Invalid resume document" });
        return;
      }

      await saveResume(resumePath, backupDir, request.body);
      response.status(204).send();
    } catch (error) {
      response.status(500).json({ error: error instanceof Error ? error.message : String(error) });
    }
  });

  app.post("/api/export", async (_request, response) => {
    if (!outputPath || !previewUrl) {
      response.status(503).json({ error: "PDF export is not configured" });
      return;
    }

    try {
      await exportResumePdf({ previewUrl, outputPath });
      response.json({ path: outputPath });
    } catch (error) {
      response.status(500).json({ error: error instanceof Error ? error.message : String(error) });
    }
  });

  return app;
}
