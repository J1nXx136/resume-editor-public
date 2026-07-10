import type { ResumeStyles, SectionType } from "../types/resume";

export function mergeSectionStyle(styles: ResumeStyles, sectionType: SectionType) {
  const override = styles.sectionOverrides[sectionType] ?? {};

  return {
    heading: { ...styles.heading, ...override.heading },
    entry: { ...styles.entry, ...override.entry },
    list: { ...styles.list, ...override.list }
  };
}
