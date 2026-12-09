import { GitFork, Star } from 'lucide-react';
import {
  formatGitHubCount,
  GITHUB_FORK_URL,
  GITHUB_REPO_URL,
  type GitHubStats,
} from '../hooks/useGitHubStats';

interface FooterProps {
  githubStats: GitHubStats;
}

export function Footer({ githubStats }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-zinc-200/80 bg-zinc-50/60 dark:border-zinc-800/80 dark:bg-zinc-900/40">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-4 py-8 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:px-6 lg:px-9">
        <p className="font-medium text-zinc-700 dark:text-zinc-300">
          Instant Learning — Curated directory of interactive websites for learning.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
          <p>Swipe or use arrow keys on any card to explore previews · Press / to search</p>
          <div className="inline-flex items-center gap-1.5">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 font-semibold text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 focus-ring"
            >
              <Star
                className="h-3.5 w-3.5 text-amber-500 transition-colors group-hover:fill-amber-400"
                aria-hidden="true"
              />
              <span>Star on GitHub</span>
              {githubStats.stars !== null && (
                <span className="rounded-full bg-zinc-100 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                  {formatGitHubCount(githubStats.stars)}
                </span>
              )}
            </a>

            <a
              href={GITHUB_FORK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 font-semibold text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 focus-ring"
            >
              <GitFork className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
              <span>Fork</span>
              {githubStats.forks !== null && (
                <span className="rounded-full bg-zinc-100 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                  {formatGitHubCount(githubStats.forks)}
                </span>
              )}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
