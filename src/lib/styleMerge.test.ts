import { describe, expect, it } from "vitest";
import { mergeSectionStyle } from "./styleMerge";
import type { ResumeStyles } from "../types/resume";

const styles: ResumeStyles = {
  page: { widthMm: 210, heightMm: 297, marginTopMm: 16, marginRightMm: 17, marginBottomMm: 14, marginLeftMm: 17, scale: 1 },
  fonts: { chinese: "SimSun", latin: "Arial", nameSizePt: 18, contactSizePt: 10.5, bodySizePt: 10.5, lineHeight: 1.42 },
  portrait: { visible: true, src: "/assets/portrait.png", widthMm: 24, heightMm: 32, xMm: 168, yMm: 12, zoom: 1, objectXPercent: 50, objectYPercent: 50 },
  header: { nameLetterSpacingEm: 0.35, contactGapMm: 2.2, labelOffsetMm: 2 },
  heading: { barHeightMm: 7.4, barColor: "#eeeeee", accentWidthMm: 2.8, accentHeightMm: 7.4, fontSizePt: 12, marginBeforeMm: 4, marginAfterMm: 2.6 },
  entry: { titleSizePt: 10.8, bodySizePt: 10.4, dateColumnMm: 36, dateRightMm: 0, gapMm: 2.4 },
  list: { bullet: "•", indentMm: 4.2, textGapMm: 2, rowGapMm: 1.4 },
  sectionOverrides: {
    projects: { entry: { gapMm: 1.1 }, list: { rowGapMm: 0.8 } }
  }
};

describe("mergeSectionStyle", () => {
  it("returns global styles for sections without overrides", () => {
    expect(mergeSectionStyle(styles, "education").entry.gapMm).toBe(2.4);
  });

  it("applies section overrides without mutating global styles", () => {
    const merged = mergeSectionStyle(styles, "projects");
    expect(merged.entry.gapMm).toBe(1.1);
    expect(merged.list.rowGapMm).toBe(0.8);
    expect(styles.entry.gapMm).toBe(2.4);
  });
});
