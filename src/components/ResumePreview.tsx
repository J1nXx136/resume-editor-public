import { useLayoutEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { isOverflowing } from "../lib/overflow";
import type { ResumeDocument } from "../types/resume";
import { ResumeSectionView } from "./resumeSections";

export function ResumePreview({ resume, onOverflowChange }: { resume: ResumeDocument; onOverflowChange?: (overflowing: boolean) => void }) {
  const pageRef = useRef<HTMLElement>(null);
  const { styles } = resume;
  const cssVariables = {
    "--page-width": `${styles.page.widthMm}mm`,
    "--page-height": `${styles.page.heightMm}mm`,
    "--margin-top": `${styles.page.marginTopMm}mm`,
    "--margin-right": `${styles.page.marginRightMm}mm`,
    "--margin-bottom": `${styles.page.marginBottomMm}mm`,
    "--margin-left": `${styles.page.marginLeftMm}mm`,
    "--resume-scale": styles.page.scale,
    "--font-cn": styles.fonts.chinese,
    "--font-latin": styles.fonts.latin,
    "--name-size": `${styles.fonts.nameSizePt}pt`,
    "--contact-size": `${styles.fonts.contactSizePt}pt`,
    "--body-size": `${styles.fonts.bodySizePt}pt`,
    "--line-height": styles.fonts.lineHeight,
    "--name-letter-spacing": `${styles.header.nameLetterSpacingEm}em`,
    "--contact-gap": `${styles.header.contactGapMm}mm`,
    "--label-offset": `${styles.header.labelOffsetMm}mm`,
    "--portrait-width": `${styles.portrait.widthMm}mm`,
    "--portrait-height": `${styles.portrait.heightMm}mm`,
    "--portrait-x": `${styles.portrait.xMm}mm`,
    "--portrait-y": `${styles.portrait.yMm}mm`,
    "--portrait-zoom": styles.portrait.zoom,
    "--portrait-object-x": `${styles.portrait.objectXPercent}%`,
    "--portrait-object-y": `${styles.portrait.objectYPercent}%`
  } as CSSProperties;

  useLayoutEffect(() => {
    if (pageRef.current) {
      onOverflowChange?.(isOverflowing(pageRef.current));
    }
  }, [resume, onOverflowChange]);

  return (
    <article className="resume-page" ref={pageRef} style={cssVariables}>
      <header className="resume-header">
        <h1>{resume.profile.name}</h1>
        <p>电话：{resume.profile.phone}　|　邮箱：{resume.profile.email}　|　{resume.profile.location}</p>
        <p>籍贯：{resume.profile.hometown}　|　个人主页：{resume.profile.homepage}</p>
        <p>{resume.profile.graduationLabel}</p>
      </header>
      {styles.portrait.visible ? <img className="portrait" src={styles.portrait.src} alt="简历照片" /> : null}
      {resume.sections.map((section) => <ResumeSectionView key={section.id} section={section} styles={styles} />)}
    </article>
  );
}
