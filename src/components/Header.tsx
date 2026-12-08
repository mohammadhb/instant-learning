import { Bookmark, Compass, Search, X } from 'lucide-react';
import type { RefObject } from 'react';

interface HeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  savedOnly: boolean;
  bookmarkCount: number;
  onToggleSavedOnly: () => void;
  onResetHome: () => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
}

export function Header({
  search,
  onSearchChange,
  savedOnly,
  bookmarkCount,
  onToggleSavedOnly,
  onResetHome,
  searchInputRef,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={onResetHome}
          className="flex shrink-0 items-center gap-2.5 rounded-lg text-left focus-ring"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-950 text-white shadow-xs">
            <Compass className="h-4.5 w-4.5" />
          </div>
          <div className="hidden sm:block">
            <span className="block text-[15px] font-bold tracking-tight text-zinc-950">
              Instant Learning
            </span>
            <span className="block text-[11px] font-medium leading-none text-zinc-500">
              Curated Learning Sites
            </span>
          </div>
        </button>

        {/* Mobbin-style Centered Pill Search Bar */}
        <div className="relative flex-1 max-w-xl">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search learning sites, skills, or tags..."
            aria-label="Search learning websites"
            className="h-10 w-full rounded-full bg-zinc-100/90 pl-10 pr-14 text-sm text-zinc-950 placeholder:text-zinc-500 transition-all hover:bg-zinc-200/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-950/15 focus:shadow-xs [&::-webkit-search-cancel-button]:hidden"
          />
          {search ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-zinc-500 hover:bg-zinc-200/80 hover:text-zinc-900 focus-ring"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd
              className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-zinc-300/80 bg-white px-1.5 py-0.5 text-[11px] font-medium text-zinc-400 sm:inline-block"
              aria-hidden="true"
            >
              /
            </kbd>
          )}
        </div>

        {/* Saved Filter Button */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleSavedOnly}
            aria-pressed={savedOnly}
            className={`inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-xs font-semibold transition-all focus-ring ${
              savedOnly
                ? 'border-zinc-950 bg-zinc-950 text-white'
                : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${savedOnly ? 'fill-current' : ''}`} />
            <span className="hidden sm:inline">Saved</span>
            <span
              className={`inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                savedOnly ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-700'
              }`}
            >
              {bookmarkCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
