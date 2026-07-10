import type { ResumeDocument } from "../types/resume";

const readError = async (response: Response) => {
  try {
    const body = (await response.json()) as { error?: string };
    return body.error ?? response.statusText;
  } catch {
    return response.statusText;
  }
};

export async function fetchResume(): Promise<ResumeDocument> {
  const response = await fetch("/api/resume");

  if (!response.ok) {
    throw new Error(`Failed to fetch resume: ${await readError(response)}`);
  }

  return (await response.json()) as ResumeDocument;
}

export async function saveResume(resume: ResumeDocument): Promise<void> {
  const response = await fetch("/api/resume", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(resume)
  });

  if (!response.ok) {
    throw new Error(`Failed to save resume: ${await readError(response)}`);
  }
}

export async function exportPdf(): Promise<{ path: string }> {
  const response = await fetch("/api/export", { method: "POST" });

  if (!response.ok) {
    throw new Error(`Failed to export PDF: ${await readError(response)}`);
  }

  return (await response.json()) as { path: string };
}
