import type { ReactNode } from "react";
import type { ResumeSection } from "../types/resume";

type SectionsEditorProps = {
  sections: ResumeSection[];
  onChange: (sections: ResumeSection[]) => void;
};

export function SectionsEditor({ sections, onChange }: SectionsEditorProps) {
  const updateSection = (index: number, next: ResumeSection) => {
    onChange(sections.map((section, sectionIndex) => (sectionIndex === index ? next : section)));
  };

  return (
    <section className="control-group" aria-labelledby="sections-heading">
      <h2 id="sections-heading">区块内容</h2>
      {sections.map((section, index) => (
        <details className="section-control" key={section.id}>
          <summary>{section.title}</summary>
          <label>
            区块标题
            <input value={section.title} onChange={(event) => updateSection(index, { ...section, title: event.target.value })} />
          </label>
          <label className="inline-control">
            <input
              type="checkbox"
              checked={section.visible}
              onChange={() => updateSection(index, { ...section, visible: !section.visible })}
            />
            显示
          </label>
          <SectionEntries section={section} onChange={(next) => updateSection(index, next)} />
        </details>
      ))}
    </section>
  );
}

function SectionEntries({ section, onChange }: { section: ResumeSection; onChange: (section: ResumeSection) => void }) {
  switch (section.type) {
    case "education":
      return section.entries.map((entry, index) => (
        <EntryEditor key={entry.id} title={`教育经历 ${index + 1}`}>
          <TextField label="学校" value={entry.school} onChange={(school) => onChange({ ...section, entries: replace(section.entries, index, { ...entry, school }) })} />
          <TextField label="专业" value={entry.major} onChange={(major) => onChange({ ...section, entries: replace(section.entries, index, { ...entry, major }) })} />
          <TextField label="学历" value={entry.degree} onChange={(degree) => onChange({ ...section, entries: replace(section.entries, index, { ...entry, degree }) })} />
          <TextField label="日期" value={entry.date} onChange={(date) => onChange({ ...section, entries: replace(section.entries, index, { ...entry, date }) })} />
          {entry.details.map((detail, detailIndex) => (
            <TextAreaField key={detailIndex} label={`说明 ${detailIndex + 1}`} value={detail} onChange={(value) => onChange({ ...section, entries: replace(section.entries, index, { ...entry, details: replace(entry.details, detailIndex, value) }) })} />
          ))}
        </EntryEditor>
      ));
    case "internship":
      return section.entries.map((entry, index) => (
        <EntryEditor key={entry.id} title={`实习经历 ${index + 1}`}>
          <TextField label="单位" value={entry.organization} onChange={(organization) => onChange({ ...section, entries: replace(section.entries, index, { ...entry, organization }) })} />
          <TextField label="职位" value={entry.role} onChange={(role) => onChange({ ...section, entries: replace(section.entries, index, { ...entry, role }) })} />
          <TextField label="日期" value={entry.date} onChange={(date) => onChange({ ...section, entries: replace(section.entries, index, { ...entry, date }) })} />
          <TextAreaField label="描述" value={entry.description} onChange={(description) => onChange({ ...section, entries: replace(section.entries, index, { ...entry, description }) })} />
        </EntryEditor>
      ));
    case "projects":
      return section.entries.map((entry, index) => (
        <EntryEditor key={entry.id} title={`项目 ${index + 1}`}>
          <TextField label="项目名称" value={entry.name} onChange={(name) => onChange({ ...section, entries: replace(section.entries, index, { ...entry, name }) })} />
          <TextField label="角色" value={entry.role} onChange={(role) => onChange({ ...section, entries: replace(section.entries, index, { ...entry, role }) })} />
          <TextField label="日期" value={entry.date} onChange={(date) => onChange({ ...section, entries: replace(section.entries, index, { ...entry, date }) })} />
          <TextAreaField label="技术栈" value={entry.techStack ?? ""} onChange={(techStack) => onChange({ ...section, entries: replace(section.entries, index, { ...entry, techStack }) })} />
          {entry.bullets.map((bullet, bulletIndex) => (
            <TextAreaField key={bulletIndex} label={`要点 ${bulletIndex + 1}`} value={bullet} onChange={(value) => onChange({ ...section, entries: replace(section.entries, index, { ...entry, bullets: replace(entry.bullets, bulletIndex, value) }) })} />
          ))}
        </EntryEditor>
      ));
    case "skills":
    case "summary":
      return section.entries.map((entry, index) => (
        <TextAreaField key={entry.id} label={`内容 ${index + 1}`} value={entry.text} onChange={(text) => onChange({ ...section, entries: replace(section.entries, index, { ...entry, text }) })} />
      ));
  }
}

function replace<T>(items: T[], index: number, value: T): T[] {
  return items.map((item, itemIndex) => (itemIndex === index ? value : item));
}

function EntryEditor({ title, children }: { title: string; children: ReactNode }) {
  return <fieldset className="entry-editor"><legend>{title}</legend>{children}</fieldset>;
}

function TextField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return <label>{label}<input value={value} onChange={(event) => onChange(event.target.value)} /></label>;
}

function TextAreaField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return <label>{label}<textarea rows={3} value={value} onChange={(event) => onChange(event.target.value)} /></label>;
}
