import { site } from "./site";

/**
 * Live numbers from my public GitHub profile, for the Dashboard.
 * Unauthenticated, cached for an hour, so it stays far inside GitHub's rate limit.
 * Returns null when GitHub can't be reached: the card then says so instead of guessing.
 */
export interface GitHubSnapshot {
  publicRepos: number;
  followers: number;
  since: number;
  languages: { name: string; repos: number }[];
  recent: { name: string; url: string; pushedAt: string }[];
  kit: { url: string; ciPassing: boolean | null };
}

const USER = new URL(site.links.github).pathname.slice(1);
const API = "https://api.github.com";
const KIT = "claude-code-governance-kit";
const HOUR = 3600;

async function get<T>(path: string): Promise<T> {
  const res = await fetch(API + path, {
    headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
    next: { revalidate: HOUR },
  });
  if (!res.ok) throw new Error(`GitHub ${path}: ${res.status}`);
  return res.json() as Promise<T>;
}

interface User {
  public_repos: number;
  followers: number;
  created_at: string;
}

interface Repo {
  name: string;
  html_url: string;
  pushed_at: string;
  language: string | null;
  fork: boolean;
}

interface Runs {
  workflow_runs: { conclusion: string | null; status: string }[];
}

export async function getGitHubSnapshot(): Promise<GitHubSnapshot | null> {
  try {
    const [user, repos] = await Promise.all([
      get<User>(`/users/${USER}`),
      get<Repo[]>(`/users/${USER}/repos?per_page=100&sort=pushed`),
    ]);

    // Skip forks and the profile README repository (named after the account).
    const own = repos.filter((r) => !r.fork && r.name.toLowerCase() !== USER.toLowerCase());
    const counts = new Map<string, number>();
    for (const r of own) if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    const languages = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, n]) => ({ name, repos: n }));

    let ciPassing: boolean | null = null;
    try {
      const runs = await get<Runs>(`/repos/${USER}/${KIT}/actions/runs?branch=main&per_page=1`);
      const last = runs.workflow_runs[0];
      if (last && last.status === "completed") ciPassing = last.conclusion === "success";
    } catch {
      // CI status is a bonus: leave it unknown rather than fail the card
    }

    return {
      publicRepos: user.public_repos,
      followers: user.followers,
      since: new Date(user.created_at).getFullYear(),
      languages,
      recent: own.slice(0, 4).map((r) => ({ name: r.name, url: r.html_url, pushedAt: r.pushed_at })),
      kit: { url: `https://github.com/${USER}/${KIT}`, ciPassing },
    };
  } catch {
    return null;
  }
}
