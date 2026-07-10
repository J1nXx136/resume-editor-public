import { useEffect, useState } from "react";
import { EditorPanel } from "./components/EditorPanel";
import { ResumePreview } from "./components/ResumePreview";
import { createDefaultResume } from "./data/defaultResume";
import { exportPdf, fetchResume, saveResume } from "./lib/api";
import type { ResumeDocument } from "./types/resume";

export function App() {
  const [resume, setResume] = useState<ResumeDocument>(() => createDefaultResume());
  const [status, setStatus] = useState("就绪");
  const [overflowing, setOverflowing] = useState(false);

  useEffect(() => {
    let active = true;
    fetchResume()
      .then((loadedResume) => {
        if (active) {
          setResume(loadedResume);
          setStatus("已加载本地简历");
        }
      })
      .catch(() => {
        if (active) {
          setStatus("使用内置模板");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleSave = async () => {
    try {
      setStatus("保存中");
      await saveResume(resume);
      setStatus("已保存");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "保存失败");
    }
  };

  const handleExport = async () => {
    try {
      if (overflowing && !window.confirm("当前内容已超出一页，仍然导出吗？")) {
        return;
      }
      setStatus("导出中");
      await saveResume(resume);
      const result = await exportPdf();
      setStatus(`已导出：${result.path}`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "导出失败");
    }
  };

  if (window.location.pathname === "/print") {
    return <ResumePreview resume={resume} />;
  }

  return (
    <main className="app-shell">
      <aside className="editor-pane">
        <h1>简历编辑器</h1>
        <EditorPanel
          resume={resume}
          onChange={setResume}
          onSave={handleSave}
          onExport={handleExport}
          status={status}
        />
        {overflowing ? <p className="overflow-warning">内容已超出一页，请缩小字号、减少间距或压缩文本后再导出。</p> : null}
      </aside>
      <section className="preview-pane" aria-label="简历预览">
        <ResumePreview resume={resume} onOverflowChange={setOverflowing} />
      </section>
    </main>
  );
}
