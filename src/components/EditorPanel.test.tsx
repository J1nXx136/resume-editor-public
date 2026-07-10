import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { defaultResume } from "../data/defaultResume";
import { EditorPanel } from "./EditorPanel";

describe("EditorPanel", () => {
  it("updates the profile name", () => {
    const onChange = vi.fn();

    render(
      <EditorPanel
        resume={defaultResume}
        onChange={onChange}
        onSave={vi.fn()}
        onExport={vi.fn()}
        status="idle"
      />
    );

    fireEvent.change(screen.getByLabelText("姓名"), { target: { value: "新名字" } });

    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ profile: expect.objectContaining({ name: "新名字" }) })
    );
  });
});
