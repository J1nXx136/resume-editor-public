import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { createDefaultResume, defaultResume } from "./defaultResume";

describe("defaultResume", () => {
  it("matches the generated data/resume.json fixture", () => {
    const resumeJson = JSON.parse(readFileSync(resolve(process.cwd(), "data/resume.json"), "utf8"));

    expect(resumeJson).toEqual(defaultResume);
  });

  it("creates isolated mutable copies without changing the canonical default", () => {
    const first = createDefaultResume();
    const second = createDefaultResume();

    first.profile.name = "Changed Name";
    first.sections[0].entries[0].id = "changed-entry";
    first.styles.portrait.src = "/assets/changed.png";

    expect(second.profile.name).toBe(defaultResume.profile.name);
    expect(second.sections[0].entries[0].id).toBe(defaultResume.sections[0].entries[0].id);
    expect(second.styles.portrait.src).toBe(defaultResume.styles.portrait.src);
    expect(defaultResume.profile.name).not.toBe("Changed Name");
    expect(defaultResume.sections[0].entries[0].id).not.toBe("changed-entry");
    expect(defaultResume.styles.portrait.src).not.toBe("/assets/changed.png");
  });
});
