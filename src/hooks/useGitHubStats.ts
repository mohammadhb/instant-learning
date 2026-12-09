import { useEffect, useState } from 'react';

export const GITHUB_REPO_OWNER = 'mohammadhb';
export const GITHUB_REPO_NAME = 'instant-learning';
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}`;
export const GITHUB_FORK_URL = `${GITHUB_REPO_URL}/fork`;

export interface GitHubStats {
  stars: number | null;
  forks: number | null;
}

const CACHE_KEY = 'instant-learning:github-stats';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

function readCachedStats(): GitHubStats | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { stars: number; forks: number; fetchedAt: number };
    if (
      typeof parsed.stars === 'number' &&
      typeof parsed.forks === 'number' &&
      typeof parsed.fetchedAt === 'number' &&
      Date.now() - parsed.fetchedAt < CACHE_TTL_MS
    ) {
      return { stars: parsed.stars, forks: parsed.forks };
    }
  } catch {
    // Ignore storage/parse errors
  }
  return null;
}

export function formatGitHubCount(count: number): string {
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (count >= 1_000) {
    return `${(count / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return String(count);
}

export function useGitHubStats(): GitHubStats {
  const [stats, setStats] = useState<GitHubStats>(() => readCachedStats() ?? { stars: null, forks: null });

  useEffect(() => {
    const cached = readCachedStats();
    if (cached) {
      setStats(cached);
      return;
    }
    if (typeof fetch !== 'function') return;

    const controller = new AbortController();

    fetch(`https://api.github.com/repos/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { stargazers_count?: unknown; forks_count?: unknown } | null) => {
        if (
          !data ||
          typeof data.stargazers_count !== 'number' ||
          typeof data.forks_count !== 'number'
        ) {
          return;
        }
        const next: GitHubStats = {
          stars: data.stargazers_count,
          forks: data.forks_count,
        };
        setStats(next);
        try {
          window.sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ ...next, fetchedAt: Date.now() })
          );
        } catch {
          // Ignore storage quota errors
        }
      })
      .catch(() => {
        // Silently ignore offline / rate-limit / abort errors
      });

    return () => controller.abort();
  }, []);

  return stats;
}
