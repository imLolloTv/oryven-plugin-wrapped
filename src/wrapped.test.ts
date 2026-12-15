import { describe, expect, it } from "bun:test";
import { formatHours, renderWrappedSvg } from "./wrapped.ts";

describe("oryven-plugin-wrapped", () => {
  it("formats watch minutes into rounded hours", () => {
    expect(formatHours(13080)).toBe("218h");
    expect(formatHours(0)).toBe("0h");
  });

  it("renders a valid XML-escaped Wrapped SVG poster", () => {
    const svg = renderWrappedSvg({
      username: "alex<demo>",
      year: 2026,
      totalMinutes: 6000,
      moviesWatched: 24,
      episodesWatched: 180,
      longestStreakDays: 19,
      averageRating: 8.6,
      topGenres: ["Sci-Fi", "Drama"],
      accent: "cobalt",
    });
    expect(svg).toContain("ORYVEN WRAPPED 2026");
    expect(svg).toContain("@alex&lt;demo&gt;");
    expect(svg).toContain("100h");
    expect(svg).toContain("8.6 / 10");
  });
});
