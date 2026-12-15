export type WrappedAccent = "cobalt" | "emerald" | "amber" | "crimson";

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
}

const ACCENT_HEX: Record<WrappedAccent, string> = {
  cobalt: "#3b82f6",
  emerald: "#34d399",
  amber: "#f59e0b",
  crimson: "#ef4444",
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
  const accent = ACCENT_HEX[input.accent ?? "cobalt"];
  const hours = formatHours(input.totalMinutes);
  const genres = input.topGenres.slice(0, 4).join(" · ") || "Cinema & TV";
  const ratingText = input.averageRating !== null ? `${input.averageRating.toFixed(1)} / 10` : "—";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
  <defs>
    <radialGradient id="glow" cx="50%" cy="15%" r="65%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="#0e0e10" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1080" height="1350" rx="48" fill="#0e0e10"/>
  <rect width="1080" height="1350" rx="48" fill="url(#glow)"/>
  <text x="84" y="130" fill="${accent}" font-family="Inter, system-ui, sans-serif" font-size="28" font-weight="700" letter-spacing="4">ORYVEN WRAPPED ${input.year}</text>
  <text x="84" y="210" fill="#f4f4f5" font-family="Inter, system-ui, sans-serif" font-size="68" font-weight="800">@${escapeXml(input.username)}</text>
  <text x="84" y="275" fill="#a1a1aa" font-family="Inter, system-ui, sans-serif" font-size="30">Your year in movies, TV shows &amp; anime</text>

  <rect x="84" y="340" width="912" height="230" rx="28" fill="#18181b" stroke="rgba(244,244,245,0.12)" stroke-width="2"/>
  <text x="132" y="415" fill="#a1a1aa" font-family="Inter, system-ui, sans-serif" font-size="26" font-weight="600">TOTAL WATCH TIME</text>
  <text x="132" y="520" fill="#f4f4f5" font-family="Inter, system-ui, sans-serif" font-size="104" font-weight="800">${escapeXml(hours)}</text>

  <rect x="84" y="605" width="440" height="210" rx="24" fill="#18181b" stroke="rgba(244,244,245,0.12)" stroke-width="2"/>
  <text x="128" y="675" fill="#a1a1aa" font-family="Inter, system-ui, sans-serif" font-size="24" font-weight="600">MOVIES WATCHED</text>
  <text x="128" y="768" fill="#f4f4f5" font-family="Inter, system-ui, sans-serif" font-size="76" font-weight="800">${input.moviesWatched}</text>

  <rect x="556" y="605" width="440" height="210" rx="24" fill="#18181b" stroke="rgba(244,244,245,0.12)" stroke-width="2"/>
  <text x="600" y="675" fill="#a1a1aa" font-family="Inter, system-ui, sans-serif" font-size="24" font-weight="600">EPISODES WATCHED</text>
  <text x="600" y="768" fill="#f4f4f5" font-family="Inter, system-ui, sans-serif" font-size="76" font-weight="800">${input.episodesWatched}</text>

  <rect x="84" y="850" width="440" height="190" rx="24" fill="#18181b" stroke="rgba(244,244,245,0.12)" stroke-width="2"/>
  <text x="128" y="916" fill="#a1a1aa" font-family="Inter, system-ui, sans-serif" font-size="24" font-weight="600">LONGEST STREAK</text>
  <text x="128" y="998" fill="${accent}" font-family="Inter, system-ui, sans-serif" font-size="64" font-weight="800">${input.longestStreakDays}d</text>

  <rect x="556" y="850" width="440" height="190" rx="24" fill="#18181b" stroke="rgba(244,244,245,0.12)" stroke-width="2"/>
  <text x="600" y="916" fill="#a1a1aa" font-family="Inter, system-ui, sans-serif" font-size="24" font-weight="600">AVERAGE RATING</text>
  <text x="600" y="998" fill="#fcd34d" font-family="Inter, system-ui, sans-serif" font-size="64" font-weight="800">${escapeXml(ratingText)}</text>

  <rect x="84" y="1075" width="912" height="135" rx="24" fill="#141417" stroke="rgba(244,244,245,0.1)" stroke-width="2"/>
  <text x="128" y="1132" fill="#8e8e98" font-family="Inter, system-ui, sans-serif" font-size="22" font-weight="600">TOP GENRES</text>
  <text x="128" y="1182" fill="#f4f4f5" font-family="Inter, system-ui, sans-serif" font-size="32" font-weight="700">${escapeXml(genres)}</text>

  <text x="84" y="1290" fill="#8e8e98" font-family="Inter, system-ui, sans-serif" font-size="24">Generated with Oryven · Self-hosted media tracking</text>
</svg>`;
}
