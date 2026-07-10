import type { ResumeStyles } from "../types/resume";

type StyleEditorProps = { styles: ResumeStyles; onChange: (styles: ResumeStyles) => void };
const parseNumber = (value: string) => Number(value) || 0;

export function StyleEditor({ styles, onChange }: StyleEditorProps) {
  const update = <K extends keyof Omit<ResumeStyles, "sectionOverrides">>(group: K, key: keyof ResumeStyles[K], value: string | number | boolean) => {
    onChange({ ...styles, [group]: { ...styles[group], [key]: value } } as ResumeStyles);
  };

  return (
    <section className="control-group" aria-labelledby="style-heading">
      <h2 id="style-heading">页面样式</h2>
      <details open><summary>页面与字体</summary><div className="number-grid">
        <NumberField label="上边距 mm" value={styles.page.marginTopMm} onChange={(v) => update("page", "marginTopMm", v)} />
        <NumberField label="右边距 mm" value={styles.page.marginRightMm} onChange={(v) => update("page", "marginRightMm", v)} />
        <NumberField label="下边距 mm" value={styles.page.marginBottomMm} onChange={(v) => update("page", "marginBottomMm", v)} />
        <NumberField label="左边距 mm" value={styles.page.marginLeftMm} onChange={(v) => update("page", "marginLeftMm", v)} />
        <NumberField label="姓名字号 pt" value={styles.fonts.nameSizePt} step="0.1" onChange={(v) => update("fonts", "nameSizePt", v)} />
        <NumberField label="联系字号 pt" value={styles.fonts.contactSizePt} step="0.1" onChange={(v) => update("fonts", "contactSizePt", v)} />
        <NumberField label="正文字号 pt" value={styles.fonts.bodySizePt} step="0.1" onChange={(v) => update("fonts", "bodySizePt", v)} />
        <NumberField label="行高" value={styles.fonts.lineHeight} step="0.01" onChange={(v) => update("fonts", "lineHeight", v)} />
      </div></details>
      <details><summary>头像与页眉</summary><div className="number-grid">
        <Check label="显示照片" checked={styles.portrait.visible} onChange={(v) => update("portrait", "visible", v)} />
        <Text label="照片路径" value={styles.portrait.src} onChange={(v) => update("portrait", "src", v)} />
        <NumberField label="照片宽 mm" value={styles.portrait.widthMm} step="0.1" onChange={(v) => update("portrait", "widthMm", v)} />
        <NumberField label="照片高 mm" value={styles.portrait.heightMm} step="0.1" onChange={(v) => update("portrait", "heightMm", v)} />
        <NumberField label="照片 X mm" value={styles.portrait.xMm} step="0.1" onChange={(v) => update("portrait", "xMm", v)} />
        <NumberField label="照片 Y mm" value={styles.portrait.yMm} step="0.1" onChange={(v) => update("portrait", "yMm", v)} />
        <NumberField label="照片缩放" value={styles.portrait.zoom} step="0.01" onChange={(v) => update("portrait", "zoom", v)} />
        <NumberField label="姓名字距 em" value={styles.header.nameLetterSpacingEm} step="0.01" onChange={(v) => update("header", "nameLetterSpacingEm", v)} />
        <NumberField label="联系行间距 mm" value={styles.header.contactGapMm} step="0.1" onChange={(v) => update("header", "contactGapMm", v)} />
        <NumberField label="毕业标签偏移 mm" value={styles.header.labelOffsetMm} step="0.1" onChange={(v) => update("header", "labelOffsetMm", v)} />
      </div></details>
      <details><summary>分区与条目</summary><div className="number-grid">
        <NumberField label="标题条高度 mm" value={styles.heading.barHeightMm} step="0.1" onChange={(v) => update("heading", "barHeightMm", v)} />
        <Text label="标题条颜色" value={styles.heading.barColor} onChange={(v) => update("heading", "barColor", v)} />
        <NumberField label="标题字号 pt" value={styles.heading.fontSizePt} step="0.1" onChange={(v) => update("heading", "fontSizePt", v)} />
        <NumberField label="标题上间距 mm" value={styles.heading.marginBeforeMm} step="0.1" onChange={(v) => update("heading", "marginBeforeMm", v)} />
        <NumberField label="标题下间距 mm" value={styles.heading.marginAfterMm} step="0.1" onChange={(v) => update("heading", "marginAfterMm", v)} />
        <NumberField label="条目标题 pt" value={styles.entry.titleSizePt} step="0.1" onChange={(v) => update("entry", "titleSizePt", v)} />
        <NumberField label="条目正文 pt" value={styles.entry.bodySizePt} step="0.1" onChange={(v) => update("entry", "bodySizePt", v)} />
        <NumberField label="条目间距 mm" value={styles.entry.gapMm} step="0.1" onChange={(v) => update("entry", "gapMm", v)} />
        <Text label="列表符号" value={styles.list.bullet} onChange={(v) => update("list", "bullet", v)} />
        <NumberField label="列表缩进 mm" value={styles.list.indentMm} step="0.1" onChange={(v) => update("list", "indentMm", v)} />
        <NumberField label="列表行距 mm" value={styles.list.rowGapMm} step="0.1" onChange={(v) => update("list", "rowGapMm", v)} />
      </div></details>
    </section>
  );
}

function NumberField({ label, value, step = "0.5", onChange }: { label: string; value: number; step?: string; onChange: (value: number) => void }) {
  return <label>{label}<input type="number" min="0" step={step} value={value} onChange={(event) => onChange(parseNumber(event.target.value))} /></label>;
}
function Text({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return <label>{label}<input value={value} onChange={(event) => onChange(event.target.value)} /></label>;
}
function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return <label className="inline-control"><input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />{label}</label>;
}
