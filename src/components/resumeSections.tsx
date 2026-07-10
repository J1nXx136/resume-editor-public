import type { CSSProperties } from "react";
import { renderInlineMarkdown } from "../lib/markdown";
import { mergeSectionStyle } from "../lib/styleMerge";
import type { ResumeSection, ResumeStyles } from "../types/resume";

type SectionProps = {
  section: ResumeSection;
  styles: ResumeStyles;
};

export function ResumeSectionView({ section, styles }: SectionProps) {
  if (!section.visible) {
    return null;
  }

  const sectionStyle = mergeSectionStyle(styles, section.type);
  const cssVariables = {
    "--section-heading-bar": `${sectionStyle.heading.barHeightMm}mm`,
    "--section-heading-color": sectionStyle.heading.barColor,
    "--section-heading-accent-width": `${sectionStyle.heading.accentWidthMm}mm`,
    "--section-heading-accent-height": `${sectionStyle.heading.accentHeightMm}mm`,
    "--section-heading-size": `${sectionStyle.heading.fontSizePt}pt`,
    "--section-margin-before": `${sectionStyle.heading.marginBeforeMm}mm`,
    "--section-margin-after": `${sectionStyle.heading.marginAfterMm}mm`,
    "--entry-title-size": `${sectionStyle.entry.titleSizePt}pt`,
    "--entry-body-size": `${sectionStyle.entry.bodySizePt}pt`,
    "--entry-date-column": `${sectionStyle.entry.dateColumnMm}mm`,
    "--entry-date-right": `${sectionStyle.entry.dateRightMm}mm`,
    "--entry-gap": `${sectionStyle.entry.gapMm}mm`,
    "--list-bullet": `"${sectionStyle.list.bullet}"`,
    "--list-indent": `${sectionStyle.list.indentMm}mm`,
    "--list-text-gap": `${sectionStyle.list.textGapMm}mm`,
    "--list-row-gap": `${sectionStyle.list.rowGapMm}mm`
  } as CSSProperties;

  return (
    <section className={`resume-section section-${section.type}`} style={cssVariables}>
      <div className="section-heading">
        <span className="section-accent" aria-hidden="true" />
        <h2>{section.title}</h2>
      </div>
      <div className="section-body">{renderEntries(section)}</div>
    </section>
  );
}

function renderEntries(section: ResumeSection) {
  switch (section.type) {
    case "education":
      return section.entries.map((entry) => (
        <article className="resume-entry" key={entry.id}>
          <EntryLine title={entry.school} detail={`${entry.major} ${entry.degree}`} date={entry.date} />
          {entry.details.map((detail, index) => <p key={index}>{renderInlineMarkdown(detail)}</p>)}
        </article>
      ));
    case "internship":
      return section.entries.map((entry) => (
        <article className="resume-entry" key={entry.id}>
          <EntryLine title={entry.organization} detail={entry.role} date={entry.date} />
          <p>{renderInlineMarkdown(entry.description)}</p>
        </article>
      ));
    case "projects":
      return section.entries.map((entry) => (
        <article className="resume-entry project-entry" key={entry.id}>
          <EntryLine title={entry.name} detail={entry.role} date={entry.date} />
          {entry.techStack ? <Bullet text={`技术栈：${entry.techStack}`} /> : null}
          {entry.bullets.map((bullet, index) => <Bullet key={index} text={bullet} />)}
        </article>
      ));
    case "skills":
    case "summary":
      return section.entries.map((entry) => <Bullet key={entry.id} text={entry.text} />);
  }
}

function EntryLine({ title, detail, date }: { title: string; detail: string; date: string }) {
  return (
    <div className="entry-line">
      <strong>{title}</strong>
      <span>{detail}</span>
      <time>{date}</time>
    </div>
  );
}

function Bullet({ text }: { text: string }) {
  return <p className="bullet-row">{renderInlineMarkdown(text)}</p>;
}
