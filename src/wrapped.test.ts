import { describe, expect, it } from "bun:test";
import { formatHours, renderWrappedSvg } from "./wrapped.ts";

describe("oryven-plugin-wrapped", () => {
  it("formats watch minutes into rounded hours", () => {
    expect(formatHours(13080)).toBe("218h");
    expect(formatHours(0)).toBe("0h");
  });

  it("renders a valid XML-escaped Wrapped SVG poster in English by default", () => {
    const svg = renderWrappedSvg({
      username: "alex<demo>",
      year: 2026,
      totalMinutes: 6000,
      moviesWatched: 24,
      episodesWatched: 180,
      longestStreakDays: 19,
      averageRating: 8.6,
      topGenres: ["Sci-Fi", "Drama"],
      accent: "amber",
    });
    expect(svg).toContain("ORYVEN WRAPPED 2026");
    expect(svg).toContain("@alex&lt;demo&gt;");
    expect(svg).toContain("100");
    expect(svg).toContain("8.6 / 10");
    expect(svg).toContain("TOTAL WATCH TIME");
    expect(svg).toContain("#e5a00d");
  });

  it("renders localized Italian labels inside the poster when locale is it", () => {
    const svg = renderWrappedSvg({
      username: "lorenzo",
      year: 2026,
      totalMinutes: 3600,
      moviesWatched: 12,
      episodesWatched: 64,
      longestStreakDays: 9,
      averageRating: 9.0,
      topGenres: ["Drama", "Sci-Fi"],
      locale: "it",
    });
    expect(svg).toContain("TEMPO DI VISIONE");
    expect(svg).toContain("FILM VISTI");
    expect(svg).toContain("EPISODI VISTI");
    expect(svg).toContain("9g");
    expect(svg).toContain("GENERI PREFERITI");
  });
});
