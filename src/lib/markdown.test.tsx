import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderInlineMarkdown } from "./markdown";

describe("renderInlineMarkdown", () => {
  it("renders bold spans from double asterisks", () => {
    render(<p>{renderInlineMarkdown("完成 **示例项目**")}</p>);

    expect(screen.getByText("示例项目").tagName).toBe("STRONG");
  });
});
