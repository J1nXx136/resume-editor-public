import type { Server } from "node:http";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import type { ResumeDocument } from "../src/types/resume.js";
import { createApp } from "./app.js";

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

const listen = async (app: ReturnType<typeof createApp>) => {
  const server = await new Promise<Server>((resolve) => {
    const listeningServer = app.listen(0, "127.0.0.1", () => resolve(listeningServer));
  });
  const address = server.address();
  if (!address || typeof address === "string") {
    throw new Error("Expected TCP server address");
  }
  return { server, url: `http://127.0.0.1:${address.port}` };
};

describe("resume API app", () => {
  const tempDirs: string[] = [];
  const servers: Server[] = [];

  const makeTempDir = async () => {
    const dir = await mkdtemp(join(tmpdir(), "resume-api-"));
    tempDirs.push(dir);
    return dir;
  };

  afterEach(async () => {
    await Promise.all(
      servers.splice(0).map(
        (server) =>
          new Promise<void>((resolve, reject) => {
            server.close((error) => (error ? reject(error) : resolve()));
          })
      )
    );
    await Promise.all(tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })));
  });

  it("PUT /api/resume returns 400 for invalid resume data and leaves the existing resume unchanged", async () => {
    const dir = await makeTempDir();
    const resumePath = join(dir, "resume.json");
    const backupDir = join(dir, "backups");
    const assetsDir = join(dir, "assets");
    const existingResume = makeResume("Existing Resume");
    const existingContents = `${JSON.stringify(existingResume, null, 2)}\n`;
    await mkdir(assetsDir, { recursive: true });
    await writeFile(resumePath, existingContents, "utf8");

    const { server, url } = await listen(createApp({ resumePath, backupDir, assetsDir }));
    servers.push(server);

    const response = await fetch(`${url}/api/resume`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ profile: null, sections: "not sections", styles: {} })
    });

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ error: expect.any(String) });
    await expect(readFile(resumePath, "utf8")).resolves.toBe(existingContents);
  });
});
