import { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronDown,
  Compass,
  GitFork,
  Moon,
  Search,
  Star,
  Sun,
  X,
} from 'lucide-react';
import type { RefObject } from 'react';
import { CATEGORIES, CATEGORY_MAP } from '../data/sites';
import {
  formatGitHubCount,
  GITHUB_FORK_URL,
  GITHUB_REPO_URL,
  type GitHubStats,
} from '../hooks/useGitHubStats';
import type { CategoryId } from '../types/learning';

interface HeaderProps {
  search: string;
  totalSites: number;
  category: CategoryId | 'all';
  onSearchChange: (value: string) => void;
  onCategoryChange: (category: CategoryId | 'all') => void;
  savedOnly: boolean;
  bookmarkCount: number;
  onToggleSavedOnly: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  githubStats: GitHubStats;
  onResetHome: () => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
}

export function Header({
  search,
  totalSites,
  category,
  onSearchChange,
  onCategoryChange,
  savedOnly,
  bookmarkCount,
  onToggleSavedOnly,
  isDark,
  onToggleTheme,
  githubStats,
  onResetHome,
  searchInputRef,
}: HeaderProps) {
  const [scopeOpen, setScopeOpen] = useState(false);
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (scopeRef.current && !scopeRef.current.contains(e.target as Node)) {
        setScopeOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setScopeOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const currentScopeLabel =
    category === 'all' ? 'All topics' : (CATEGORY_MAP[category]?.shortLabel ?? 'All topics');

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/95 backdrop-blur-md transition-colors dark:border-zinc-800/80 dark:bg-zinc-950/90">
      <div className="mx-auto flex h-[70px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:gap-5 sm:px-6 lg:px-9">
        {/* Left Group: Brand + Scoped Search Pill */}
        <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-6">
          {/* Brand */}
          <button
            type="button"
            onClick={onResetHome}
            className="flex shrink-0 items-center gap-2.5 rounded-lg text-left focus-ring"
          >
            <div className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950">
              <Compass className="h-[18px] w-[18px]" />
            </div>
            <span className="hidden text-[15px] font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:inline">
              Instant Learning
            </span>
          </button>

          {/* Scoped Search Pill */}
          <div className="relative flex h-11 min-w-0 flex-1 max-w-[560px] items-center gap-2 rounded-full border border-zinc-200 bg-zinc-100/90 py-1 pl-4 pr-1.5 shadow-2xs transition-all hover:bg-zinc-200/50 focus-within:border-zinc-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-zinc-950/10 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800/80 dark:focus-within:border-zinc-700 dark:focus-within:bg-zinc-900 dark:focus-within:ring-zinc-600/40">
            <input
              ref={searchInputRef}
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search cryptography, Raft, SQL, 3D..."
              aria-label="Search learning websites"
              className="min-w-0 flex-1 bg-transparent text-[13.5px] text-zinc-950 placeholder:text-zinc-500 focus:outline-none dark:text-zinc-50 dark:placeholder:text-zinc-400 [&::-webkit-search-cancel-button]:hidden"
            />

            {search ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-200/80 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 focus-ring"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd
                className="pointer-events-none hidden shrink-0 rounded-[5px] border border-zinc-200 bg-white px-1.5 py-0.5 text-[11px] font-semibold text-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 md:inline-block"
                aria-hidden="true"
              >
                /
              </kbd>
            )}

            <div
              className="hidden h-5 w-px shrink-0 bg-zinc-300/80 dark:bg-zinc-700 sm:block"
              aria-hidden="true"
            />

            {/* Inline Topic Scope Dropdown */}
            <div className="relative hidden shrink-0 sm:block" ref={scopeRef}>
              <button
                type="button"
                onClick={() => setScopeOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={scopeOpen}
                aria-label={`Search topic scope: ${currentScopeLabel}`}
                className="inline-flex h-8 items-center gap-1 rounded-full px-2 text-[12.5px] font-semibold text-zinc-900 transition-colors hover:bg-zinc-200/70 dark:text-zinc-100 dark:hover:bg-zinc-800 focus-ring"
              >
                <span className="max-w-[110px] truncate">{currentScopeLabel}</span>
                <ChevronDown className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              </button>

              {scopeOpen && (
                <div
                  role="listbox"
                  aria-label="Search topic scope"
                  className="absolute right-0 z-30 mt-2.5 w-56 origin-top-right rounded-xl border border-zinc-200 bg-white p-1.5 shadow-xl ring-1 ring-black/5 dark:border-zinc-800 dark:bg-zinc-900 dark:ring-white/10"
                >
                  <button
                    type="button"
                    role="option"
                    aria-selected={category === 'all'}
                    onClick={() => {
                      onCategoryChange('all');
                      setScopeOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors focus-ring ${
                      category === 'all'
                        ? 'bg-zinc-100 font-semibold text-zinc-950 dark:bg-zinc-800 dark:text-zinc-50'
                        : 'font-medium text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-50'
                    }`}
                  >
                    <span>All topics ({totalSites})</span>
                    {category === 'all' && <Check className="h-3.5 w-3.5" />}
                  </button>

                  <div className="my-1 h-px bg-zinc-100 dark:bg-zinc-800" />

                  {CATEGORIES.map((cat) => {
                    const selected = category === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          onCategoryChange(cat.id);
                          setScopeOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors focus-ring ${
                          selected
                            ? 'bg-zinc-100 font-semibold text-zinc-950 dark:bg-zinc-800 dark:text-zinc-50'
                            : 'font-medium text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-50'
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: cat.accent }}
                            aria-hidden="true"
                          />
                          <span className="truncate">{cat.shortLabel}</span>
                        </span>
                        {selected && <Check className="h-3.5 w-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Solid Circular Search Action */}
            <button
              type="button"
              onClick={() => searchInputRef.current?.focus()}
              aria-label="Focus search input"
              className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-zinc-950 text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 focus-ring"
            >
              <Search className="h-[15px] w-[15px]" />
            </button>
          </div>
        </div>

        {/* Right Actions: GitHub Stars & Forks + Theme Toggle + High-Contrast Saved */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="inline-flex h-10 shrink-0 items-center overflow-hidden rounded-full border border-zinc-200 bg-white text-[12.5px] font-semibold text-zinc-700 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                githubStats.stars !== null
                  ? `Star Instant Learning on GitHub (${githubStats.stars} stars)`
                  : 'Star Instant Learning on GitHub'
              }
              title="Star on GitHub"
              className="group inline-flex h-full items-center justify-center gap-1.5 px-2.5 transition-colors hover:bg-zinc-50 hover:text-zinc-950 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 md:px-3 focus-ring"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
              <Star
                className="hidden h-3.5 w-3.5 text-amber-500 transition-colors group-hover:fill-amber-400 md:inline"
                aria-hidden="true"
              />
              <span className="hidden md:inline">Star</span>
              {githubStats.stars !== null && (
                <span
                  data-testid="github-stars-count"
                  className="hidden rounded-full bg-zinc-100 px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 md:inline-flex"
                >
                  {formatGitHubCount(githubStats.stars)}
                </span>
              )}
            </a>

            <span
              className="hidden h-4 w-px bg-zinc-200 dark:bg-zinc-800 lg:block"
              aria-hidden="true"
            />

            <a
              href={GITHUB_FORK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                githubStats.forks !== null
                  ? `Fork Instant Learning on GitHub (${githubStats.forks} forks)`
                  : 'Fork Instant Learning on GitHub'
              }
              title="Fork on GitHub"
              className="hidden h-full items-center gap-1.5 px-3 transition-colors hover:bg-zinc-50 hover:text-zinc-950 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 lg:inline-flex focus-ring"
            >
              <GitFork className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
              <span>Fork</span>
              {githubStats.forks !== null && (
                <span
                  data-testid="github-forks-count"
                  className="rounded-full bg-zinc-100 px-1.5 py-0.5 text-[11px] font-bold tabular-nums text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                >
                  {formatGitHubCount(githubStats.forks)}
                </span>
              )}
            </a>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            title={isDark ? 'Light mode' : 'Dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 focus-ring"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleSavedOnly}
            aria-pressed={savedOnly}
            className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full border-[1.5px] border-zinc-950 bg-zinc-950 px-4 text-[13px] font-semibold text-white transition-all hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 focus-ring ${
              savedOnly
                ? 'ring-2 ring-zinc-950 ring-offset-2 dark:ring-zinc-100 dark:ring-offset-zinc-950'
                : ''
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${savedOnly ? 'fill-current' : ''}`} />
            <span className="hidden sm:inline">Saved</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-bold tabular-nums text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
              {bookmarkCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
