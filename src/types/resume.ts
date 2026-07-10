export type SectionType = "education" | "internship" | "projects" | "skills" | "summary";

export interface Profile {
  name: string;
  phone: string;
  email: string;
  location: string;
  hometown: string;
  homepage: string;
  graduationLabel: string;
}

export interface EducationEntry {
  id: string;
  school: string;
  major: string;
  degree: string;
  date: string;
  details: string[];
}

export interface InternshipEntry {
  id: string;
  organization: string;
  role: string;
  date: string;
  description: string;
}

export interface ProjectEntry {
  id: string;
  name: string;
  role: string;
  date: string;
  techStack?: string;
  bullets: string[];
}

export interface TextListEntry {
  id: string;
  text: string;
}

export type SectionEntry = EducationEntry | InternshipEntry | ProjectEntry | TextListEntry;

interface BaseResumeSection {
  id: string;
  title: string;
  visible: boolean;
}

export interface EducationSection extends BaseResumeSection {
  type: "education";
  entries: EducationEntry[];
}

export interface InternshipSection extends BaseResumeSection {
  type: "internship";
  entries: InternshipEntry[];
}

export interface ProjectsSection extends BaseResumeSection {
  type: "projects";
  entries: ProjectEntry[];
}

export interface SkillsSection extends BaseResumeSection {
  type: "skills";
  entries: TextListEntry[];
}

export interface SummarySection extends BaseResumeSection {
  type: "summary";
  entries: TextListEntry[];
}

export type ResumeSection = EducationSection | InternshipSection | ProjectsSection | SkillsSection | SummarySection;

export type PageStyle = {
  widthMm: number;
  heightMm: number;
  marginTopMm: number;
  marginRightMm: number;
  marginBottomMm: number;
  marginLeftMm: number;
  scale: number;
};

export type FontStyle = {
  chinese: string;
  latin: string;
  nameSizePt: number;
  contactSizePt: number;
  bodySizePt: number;
  lineHeight: number;
};

export type PortraitStyle = {
  visible: boolean;
  src: string;
  widthMm: number;
  heightMm: number;
  xMm: number;
  yMm: number;
  zoom: number;
  objectXPercent: number;
  objectYPercent: number;
};

export type HeaderStyle = {
  nameLetterSpacingEm: number;
  contactGapMm: number;
  labelOffsetMm: number;
};

export type HeadingStyle = {
  barHeightMm: number;
  barColor: string;
  accentWidthMm: number;
  accentHeightMm: number;
  fontSizePt: number;
  marginBeforeMm: number;
  marginAfterMm: number;
};

export type EntryStyle = {
  titleSizePt: number;
  bodySizePt: number;
  dateColumnMm: number;
  dateRightMm: number;
  gapMm: number;
};

export type ListStyle = {
  bullet: string;
  indentMm: number;
  textGapMm: number;
  rowGapMm: number;
};

export type SectionStyleOverride = {
  heading?: Partial<HeadingStyle>;
  entry?: Partial<EntryStyle>;
  list?: Partial<ListStyle>;
};

export interface ResumeStyles {
  page: PageStyle;
  fonts: FontStyle;
  portrait: PortraitStyle;
  header: HeaderStyle;
  heading: HeadingStyle;
  entry: EntryStyle;
  list: ListStyle;
  sectionOverrides: Partial<Record<SectionType, SectionStyleOverride>>;
}

export interface ResumeDocument {
  profile: Profile;
  sections: ResumeSection[];
  styles: ResumeStyles;
}
