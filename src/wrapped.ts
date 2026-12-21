export type WrappedAccent = "amber" | "sage" | "vermilion" | "cobalt" | "emerald" | "crimson";
export type WrappedLocale = "en" | "it";

export interface WrappedStatsInput {
  username: string;
  year: number;
  totalMinutes: number;
  moviesWatched: number;
  episodesWatched: number;
  longestStreakDays: number;
  averageRating: number | null;
  topGenres: string[];
  accent?: WrappedAccent;
  locale?: WrappedLocale;
  rangeLabel?: string;
}

const ACCENT_HEX: Record<WrappedAccent, string> = {
  amber: "#e5a00d",
  sage: "#5fb384",
  vermilion: "#dc4a38",
  cobalt: "#60a5fa",
  emerald: "#5fb384",
  crimson: "#dc4a38",
};

const COPY: Record<
  WrappedLocale,
  {
    subtitle: string;
    totalWatchTime: string;
    moviesWatched: string;
    episodesWatched: string;
    longestStreak: string;
    averageRating: string;
    topGenres: string;
    defaultGenres: string;
    daySuffix: string;
    footer: string;
  }
> = {
  en: {
    subtitle: "Your year in movies, TV shows & anime",
    totalWatchTime: "TOTAL WATCH TIME",
    moviesWatched: "MOVIES WATCHED",
    episodesWatched: "EPISODES WATCHED",
    longestStreak: "LONGEST STREAK",
    averageRating: "AVERAGE RATING",
    topGenres: "TOP GENRES",
    defaultGenres: "Cinema & Series",
    daySuffix: "d",
    footer: "Generated with Oryven · Self-hosted media archive",
  },
  it: {
    subtitle: "Il tuo anno tra film, serie TV e anime",
    totalWatchTime: "TEMPO DI VISIONE",
    moviesWatched: "FILM VISTI",
    episodesWatched: "EPISODI VISTI",
    longestStreak: "STREAK PIÙ LUNGA",
    averageRating: "VOTO MEDIO",
    topGenres: "GENERI PREFERITI",
    defaultGenres: "Cinema e Serie",
    daySuffix: "g",
    footer: "Generato con Oryven · Archivio media self-hosted",
  },
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function formatHours(totalMinutes: number): string {
  const hours = Math.round(Math.max(0, totalMinutes) / 60);
  return `${hours}h`;
}

export function renderWrappedSvg(input: WrappedStatsInput): string {
  const locale: WrappedLocale = input.locale === "it" ? "it" : "en";
  const copy = COPY[locale];
  const accent = ACCENT_HEX[input.accent ?? "amber"] ?? ACCENT_HEX.amber;
  const hoursNum = Math.round(Math.max(0, input.totalMinutes) / 60);
  const genres = input.topGenres.slice(0, 4).join(" · ") || copy.defaultGenres;
  const ratingText = input.averageRating !== null ? `${input.averageRating.toFixed(1)} / 10` : "—";
  const rangeText = input.rangeLabel ? ` · ${input.rangeLabel.toUpperCase()}` : "";

  const displayFont = "'Instrument Serif', Georgia, 'Times New Roman', serif";
  const sansFont = "'Plus Jakarta Sans', 'DM Sans', system-ui, -apple-system, sans-serif";
  const monoFont = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
  <rect width="1080" height="1350" rx="44" fill="#0b0a09"/>
  <rect x="28" y="28" width="1024" height="1294" rx="28" fill="none" stroke="#f2ede4" stroke-opacity="0.12" stroke-width="2"/>

  <!-- Oryven Orbital Mark -->
  <g transform="translate(918, 76)">
    <rect width="78" height="78" rx="18" fill="#131210" stroke="#f2ede4" stroke-opacity="0.14" stroke-width="2"/>
    <circle cx="39" cy="39" r="21" fill="none" stroke="${accent}" stroke-width="4.2"/>
    <ellipse cx="39" cy="39" rx="28" ry="10" transform="rotate(-24 39 39)" fill="none" stroke="#f2ede4" stroke-opacity="0.72" stroke-width="2.4"/>
    <circle cx="39" cy="39" r="6" fill="${accent}"/>
  </g>

  <!-- Header -->
  <text x="84" y="114" fill="${accent}" font-family="${monoFont}" font-size="22" font-weight="600" letter-spacing="3">ORYVEN WRAPPED ${input.year}${escapeXml(rangeText)}</text>
  <text x="84" y="218" fill="#f2ede4" font-family="${displayFont}" font-size="96" font-weight="400">@${escapeXml(input.username)}</text>
  <text x="84" y="274" fill="#a8a093" font-family="${sansFont}" font-size="28" font-weight="400">${escapeXml(copy.subtitle)}</text>

  <!-- Rule -->
  <line x1="84" y1="324" x2="996" y2="324" stroke="#f2ede4" stroke-opacity="0.12" stroke-width="1.5"/>

  <!-- Hero Watch Time Band -->
  <text x="84" y="390" fill="#787166" font-family="${monoFont}" font-size="21" font-weight="600" letter-spacing="2.5">${escapeXml(copy.totalWatchTime)}</text>
  <text x="84" y="534" fill="#f2ede4" font-family="${displayFont}" font-size="168" font-weight="400">${hoursNum}<tspan fill="${accent}" font-style="italic" font-size="112">h</tspan></text>

  <!-- Hairline-Ruled 2x2 Telemetry Grid -->
  <line x1="84" y1="596" x2="996" y2="596" stroke="#f2ede4" stroke-opacity="0.12" stroke-width="1.5"/>
  <line x1="540" y1="596" x2="540" y2="1020" stroke="#f2ede4" stroke-opacity="0.1" stroke-width="1.5"/>
  <line x1="84" y1="808" x2="996" y2="808" stroke="#f2ede4" stroke-opacity="0.1" stroke-width="1.5"/>
  <line x1="84" y1="1020" x2="996" y2="1020" stroke="#f2ede4" stroke-opacity="0.12" stroke-width="1.5"/>

  <!-- Movies -->
  <text x="84" y="654" fill="#787166" font-family="${monoFont}" font-size="20" font-weight="600" letter-spacing="2">${escapeXml(copy.moviesWatched)}</text>
  <text x="84" y="758" fill="#f2ede4" font-family="${displayFont}" font-size="94" font-weight="400">${input.moviesWatched}</text>

  <!-- Episodes -->
  <text x="580" y="654" fill="#787166" font-family="${monoFont}" font-size="20" font-weight="600" letter-spacing="2">${escapeXml(copy.episodesWatched)}</text>
  <text x="580" y="758" fill="#f2ede4" font-family="${displayFont}" font-size="94" font-weight="400">${input.episodesWatched}</text>

  <!-- Longest Streak -->
  <text x="84" y="866" fill="#787166" font-family="${monoFont}" font-size="20" font-weight="600" letter-spacing="2">${escapeXml(copy.longestStreak)}</text>
  <text x="84" y="970" fill="${accent}" font-family="${displayFont}" font-size="92" font-weight="400">${input.longestStreakDays}${escapeXml(copy.daySuffix)}</text>

  <!-- Average Rating -->
  <text x="580" y="866" fill="#787166" font-family="${monoFont}" font-size="20" font-weight="600" letter-spacing="2">${escapeXml(copy.averageRating)}</text>
  <text x="580" y="970" fill="#f2ede4" font-family="${displayFont}" font-size="88" font-weight="400">${escapeXml(ratingText)}</text>

  <!-- Top Genres -->
  <rect x="84" y="1064" width="912" height="126" rx="18" fill="#131210" stroke="#f2ede4" stroke-opacity="0.1" stroke-width="1.5"/>
  <text x="122" y="1112" fill="#787166" font-family="${monoFont}" font-size="19" font-weight="600" letter-spacing="2">${escapeXml(copy.topGenres)}</text>
  <text x="122" y="1162" fill="#f2ede4" font-family="${sansFont}" font-size="30" font-weight="600">${escapeXml(genres)}</text>

  <!-- Footer -->
  <text x="84" y="1266" fill="#787166" font-family="${monoFont}" font-size="20">${escapeXml(copy.footer)}</text>
</svg>`;
}
