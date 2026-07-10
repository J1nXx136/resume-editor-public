import type { ResumeDocument } from "../types/resume";
import { ProfileEditor } from "./ProfileEditor";
import { SectionsEditor } from "./SectionsEditor";
import { StyleEditor } from "./StyleEditor";

type EditorPanelProps = {
  resume: ResumeDocument;
  onChange: (resume: ResumeDocument) => void;
  onSave: () => void;
  onExport: () => void;
  status: string;
};

export function EditorPanel({ resume, onChange, onSave, onExport, status }: EditorPanelProps) {
  return (
    <>
      <div className="toolbar">
        <button type="button" onClick={onSave}>保存</button>
        <button type="button" onClick={onExport}>导出 PDF</button>
        <output className="save-status" aria-live="polite">{status}</output>
      </div>
      <ProfileEditor profile={resume.profile} onChange={(profile) => onChange({ ...resume, profile })} />
      <SectionsEditor sections={resume.sections} onChange={(sections) => onChange({ ...resume, sections })} />
      <StyleEditor styles={resume.styles} onChange={(styles) => onChange({ ...resume, styles })} />
    </>
  );
}
