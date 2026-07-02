import { describe, it, expect } from "vitest";
import { truncate, formatDate } from "@/lib/utils/format";

describe("format utils", () => {
  it("should truncate long strings", () => {
    expect(truncate("hello world", 8)).toBe("hello...");
    expect(truncate("short", 10)).toBe("short");
  });

  it("should format dates", () => {
    const date = new Date(2024, 0, 15); // Month is 0-indexed
    const formatted = formatDate(date);
    expect(formatted).toContain("Jan");
    expect(formatted).toContain("15");
    expect(formatted).toContain("2024");
  });
});
