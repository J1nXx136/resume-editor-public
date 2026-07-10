import type { ResumeDocument, SectionType } from "../src/types/resume.js";

const sectionTypes = new Set<SectionType>(["education", "internship", "projects", "skills", "summary"]);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isString = (value: unknown) => typeof value === "string";
const isNumber = (value: unknown) => typeof value === "number" && Number.isFinite(value);
const isBoolean = (value: unknown) => typeof value === "boolean";

const hasStrings = (value: Record<string, unknown>, keys: string[]) => keys.every((key) => isString(value[key]));
const hasNumbers = (value: Record<string, unknown>, keys: string[]) => keys.every((key) => isNumber(value[key]));

const isProfile = (value: unknown) =>
  isRecord(value) &&
  hasStrings(value, ["name", "phone", "email", "location", "hometown", "homepage", "graduationLabel"]);

const isSection = (value: unknown) =>
  isRecord(value) &&
  isString(value.id) &&
  isString(value.title) &&
  isBoolean(value.visible) &&
  isString(value.type) &&
  sectionTypes.has(value.type as SectionType) &&
  Array.isArray(value.entries);

const isStyles = (value: unknown) => {
  if (!isRecord(value)) {
    return false;
  }

  const { page, fonts, portrait, header, heading, entry, list, sectionOverrides } = value;

  return (
    isRecord(page) &&
    hasNumbers(page, ["widthMm", "heightMm", "marginTopMm", "marginRightMm", "marginBottomMm", "marginLeftMm", "scale"]) &&
    isRecord(fonts) &&
    hasStrings(fonts, ["chinese", "latin"]) &&
    hasNumbers(fonts, ["nameSizePt", "contactSizePt", "bodySizePt", "lineHeight"]) &&
    isRecord(portrait) &&
    isBoolean(portrait.visible) &&
    isString(portrait.src) &&
    hasNumbers(portrait, ["widthMm", "heightMm", "xMm", "yMm", "zoom", "objectXPercent", "objectYPercent"]) &&
    isRecord(header) &&
    hasNumbers(header, ["nameLetterSpacingEm", "contactGapMm", "labelOffsetMm"]) &&
    isRecord(heading) &&
    isString(heading.barColor) &&
    hasNumbers(heading, [
      "barHeightMm",
      "accentWidthMm",
      "accentHeightMm",
      "fontSizePt",
      "marginBeforeMm",
      "marginAfterMm"
    ]) &&
    isRecord(entry) &&
    hasNumbers(entry, ["titleSizePt", "bodySizePt", "dateColumnMm", "dateRightMm", "gapMm"]) &&
    isRecord(list) &&
    isString(list.bullet) &&
    hasNumbers(list, ["indentMm", "textGapMm", "rowGapMm"]) &&
    isRecord(sectionOverrides)
  );
};

export const isResumeDocument = (value: unknown): value is ResumeDocument =>
  isRecord(value) && isProfile(value.profile) && Array.isArray(value.sections) && value.sections.every(isSection) && isStyles(value.styles);
