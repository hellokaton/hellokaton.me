import { PROFILE } from "@/data/profile";

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GithubTelemetry {
  followers: number;
  totalStars: number;
  contributions12m: number;
  publicRepos: number;
  days: ContributionDay[];
  fetchedAt: string;
  live: boolean;
}

function generateDeterministicFallbackDays(): ContributionDay[] {
  const days: ContributionDay[] = [];
  const now = new Date("2026-12-06T00:00:00Z");
  const totalDays = 364;
  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 86400_000);
    const iso = d.toISOString().slice(0, 10);
    const seed = (i * 17 + d.getUTCMonth() * 31 + d.getUTCDate() * 7) % 100;
    const recentBoost = i < 120 ? 18 : 0;
    const score = seed + recentBoost;
    let level: 0 | 1 | 2 | 3 | 4 = 0;
    let count = 0;
    if (score > 86) {
      level = 4;
      count = 24 + (seed % 18);
    } else if (score > 64) {
      level = 3;
      count = 12 + (seed % 11);
    } else if (score > 40) {
      level = 2;
      count = 5 + (seed % 7);
    } else if (score > 20) {
      level = 1;
      count = 1 + (seed % 4);
    }
    days.push({ date: iso, count, level });
  }
  return days;
}

export async function getGithubTelemetry(): Promise<GithubTelemetry> {
  const fallback: GithubTelemetry = {
    followers: PROFILE.fallbackStats.githubFollowers,
    totalStars: PROFILE.fallbackStats.totalStars,
    contributions12m: PROFILE.fallbackStats.contributions12m,
    publicRepos: PROFILE.fallbackStats.publicOriginalRepos,
    days: generateDeterministicFallbackDays(),
    fetchedAt: new Date().toISOString().slice(0, 10),
    live: false,
  };

  try {
    const [userRes, contribRes] = await Promise.all([
      fetch("https://api.github.com/users/hellokaton", {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "hellokaton.me",
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3500),
      }),
      fetch(
        "https://github-contributions-api.jogruber.de/v4/hellokaton?y=last",
        {
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(3500),
        },
      ),
    ]);

    let followers = fallback.followers;
    let publicRepos = fallback.publicRepos;
    let live = false;

    if (userRes.ok) {
      const userData = (await userRes.json()) as {
        followers?: number;
        public_repos?: number;
      };
      if (typeof userData.followers === "number") {
        followers = userData.followers;
        live = true;
      }
      if (typeof userData.public_repos === "number") {
        publicRepos = userData.public_repos;
      }
    }

    let days = fallback.days;
    if (contribRes.ok) {
      const cData = (await contribRes.json()) as {
        contributions?: Array<{
          date: string;
          count: number;
          level: number;
        }>;
      };
      if (
        Array.isArray(cData.contributions) &&
        cData.contributions.length > 100
      ) {
        days = cData.contributions.slice(-364).map((d) => ({
          date: d.date,
          count: d.count,
          level: Math.min(4, Math.max(0, d.level)) as 0 | 1 | 2 | 3 | 4,
        }));
        live = true;
      }
    }

    return {
      followers,
      totalStars: PROFILE.fallbackStats.totalStars,
      contributions12m: PROFILE.fallbackStats.contributions12m,
      publicRepos,
      days,
      fetchedAt: new Date().toISOString().slice(0, 10),
      live,
    };
  } catch {
    return fallback;
  }
}
