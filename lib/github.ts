import { cacheLife } from "next/cache";

export type ContributionDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type Contributions = { total: number; weeks: ContributionDay[][] };

const LEVEL: Record<string, ContributionDay["level"]> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

/**
 * The last year of public contributions for `login`, from GitHub's GraphQL
 * API. Runs on the server only (the token never reaches the browser),
 * cached and refreshed daily. Returns null when there's no token or the
 * request fails, so the heatmap is simply left out.
 */
export async function getContributions(login: string): Promise<Contributions | null> {
  "use cache";
  cacheLife("days");

  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar {
          totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } } }`,
        variables: { login },
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const json = await res.json();
    const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!cal) return null;
    return {
      total: cal.totalContributions,
      weeks: cal.weeks.map((w: { contributionDays: { date: string; contributionCount: number; contributionLevel: string }[] }) =>
        w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount, level: LEVEL[d.contributionLevel] ?? 0 })),
      ),
    };
  } catch {
    return null;
  }
}

export type Repo = { name: string; description: string | null; url: string; language: string | null; stars: number; pushedAt: string };

type RepoJson = { name: string; description: string | null; html_url: string; language: string | null; stargazers_count: number; pushed_at: string; private: boolean };

/**
 * The public repositories named in `names` (data/site.ts → labRepos), in
 * that order, for /lab. Public data, so no token is needed (one is used if
 * set, for a higher rate limit). 5-second timeout per request, cached for
 * a day. A repo that can't be loaded is skipped; null if none load, and
 * the section is left out.
 */
export async function getRepos(login: string, names: string[]): Promise<Repo[] | null> {
  "use cache";
  cacheLife("days");

  const token = process.env.GITHUB_TOKEN;
  const one = async (name: string): Promise<Repo | null> => {
    try {
      const res = await fetch(`https://api.github.com/repos/${encodeURIComponent(login)}/${encodeURIComponent(name)}`, {
        headers: { Accept: "application/vnd.github+json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) return null;
      const r: RepoJson = await res.json();
      if (r.private) return null;
      return { name: r.name, description: r.description, url: r.html_url, language: r.language, stars: r.stargazers_count, pushedAt: r.pushed_at };
    } catch {
      return null;
    }
  };
  const repos = (await Promise.all(names.map(one))).filter((r): r is Repo => r !== null);
  return repos.length ? repos : null;
}
