import { formatProductName } from "../lib/theme";

describe("formatProductName", () => {
  it("returns trimmed name", () => {
    expect(formatProductName("  Locus  ")).toBe("Locus");
  });

  it("falls back to Locus for empty input", () => {
    expect(formatProductName("   ")).toBe("Locus");
  });
});
