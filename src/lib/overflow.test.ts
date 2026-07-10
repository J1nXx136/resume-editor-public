import { describe, expect, it } from "vitest";
import { isOverflowing } from "./overflow";

describe("isOverflowing", () => {
  it("detects when content height exceeds page height", () => {
    expect(isOverflowing({ scrollHeight: 1200, clientHeight: 1000 })).toBe(true);
    expect(isOverflowing({ scrollHeight: 1000, clientHeight: 1000 })).toBe(false);
  });
});
