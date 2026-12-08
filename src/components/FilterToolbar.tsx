import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpDown,
  Check,
  ChevronDown,
  LayoutGrid,
  Layers,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { CATEGORY_MAP } from '../data/sites';
import type {
  DifficultyLevel,
  GalleryFilterState,
  PricingModel,
  SortOption,
  ViewMode,
} from '../types/learning';

interface FilterToolbarProps {
  filters: GalleryFilterState;
  totalResults: number;
  onUpdateFilter: <K extends keyof GalleryFilterState>(
    key: K,
    value: GalleryFilterState[K]
  ) => void;
  onResetFilters: () => void;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest Added' },
  { value: 'az', label: 'Alphabetical (A–Z)' },
];

const PRICING_OPTIONS: (PricingModel | 'all')[] = ['all', 'Free', 'Freemium', 'Paid'];
const LEVEL_OPTIONS: (DifficultyLevel | 'all')[] = [
  'all',
  'Beginner',
  'Intermediate',
  'Advanced',
  'All Levels',
];

export function FilterToolbar({
  filters,
  totalResults,
  onUpdateFilter,
  onResetFilters,
}: FilterToolbarProps) {
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const currentSortLabel =
    SORT_OPTIONS.find((opt) => opt.value === filters.sort)?.label ?? 'Featured';

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.category !== 'all' ||
    filters.pricing !== 'all' ||
    filters.level !== 'all' ||
    filters.savedOnly;

  return (
    <div className="flex flex-col gap-3 border-b border-zinc-200/70 pb-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Left: Pricing & Level Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Filter:</span>
          </span>

          {/* Pricing Select */}
          <label className="relative inline-flex items-center">
            <span className="sr-only">Filter by pricing</span>
            <select
              aria-label="Filter by pricing"
              value={filters.pricing}
              onChange={(e) =>
                onUpdateFilter('pricing', e.target.value as PricingModel | 'all')
              }
              className={`h-8 cursor-pointer appearance-none rounded-full border pl-3 pr-7 text-xs font-medium transition-colors focus-ring ${
                filters.pricing !== 'all'
                  ? 'border-zinc-950 bg-zinc-950 text-white'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50'
              }`}
            >
              {PRICING_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-white text-zinc-950">
                  {opt === 'all' ? 'All Pricing' : opt}
                </option>
              ))}
            </select>
            <ChevronDown
              className={`pointer-events-none absolute right-2.5 h-3.5 w-3.5 ${
                filters.pricing !== 'all' ? 'text-white' : 'text-zinc-400'
              }`}
            />
          </label>

          {/* Level Select */}
          <label className="relative inline-flex items-center">
            <span className="sr-only">Filter by difficulty level</span>
            <select
              aria-label="Filter by difficulty level"
              value={filters.level}
              onChange={(e) =>
                onUpdateFilter('level', e.target.value as DifficultyLevel | 'all')
              }
              className={`h-8 cursor-pointer appearance-none rounded-full border pl-3 pr-7 text-xs font-medium transition-colors focus-ring ${
                filters.level !== 'all'
                  ? 'border-zinc-950 bg-zinc-950 text-white'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50'
              }`}
            >
              {LEVEL_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-white text-zinc-950">
                  {opt === 'all' ? 'Any Level' : opt}
                </option>
              ))}
            </select>
            <ChevronDown
              className={`pointer-events-none absolute right-2.5 h-3.5 w-3.5 ${
                filters.level !== 'all' ? 'text-white' : 'text-zinc-400'
              }`}
            />
          </label>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex h-8 items-center gap-1 rounded-full px-2.5 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-ring"
            >
              <X className="h-3.5 w-3.5" />
              <span>Clear all</span>
            </button>
          )}
        </div>

        {/* Right: Count + View Mode Toggle + Claude Directory–style Sort Dropdown */}
        <div className="flex items-center gap-2.5">
          <span
            className="text-xs font-medium tabular-nums text-zinc-500"
            data-testid="results-count"
          >
            Showing <strong className="font-semibold text-zinc-900">{totalResults}</strong>{' '}
            {totalResults === 1 ? 'site' : 'sites'}
          </span>

          {/* View Mode Toggle (only relevant when viewing All Categories) */}
          {filters.category === 'all' && (
            <div
              className="inline-flex rounded-full border border-zinc-200 bg-zinc-50 p-0.5"
              role="group"
              aria-label="Gallery layout"
            >
              {(
                [
                  { id: 'grid', label: 'Grid', Icon: LayoutGrid },
                  { id: 'grouped', label: 'By Category', Icon: Layers },
                ] as { id: ViewMode; label: string; Icon: typeof LayoutGrid }[]
              ).map(({ id, label, Icon }) => {
                const active = filters.viewMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onUpdateFilter('viewMode', id)}
                    aria-pressed={active}
                    title={label}
                    className={`inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition-all focus-ring ${
                      active
                        ? 'bg-white text-zinc-950 shadow-xs'
                        : 'text-zinc-500 hover:text-zinc-900'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span className="hidden md:inline">{label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Sort Dropdown (Claude Directory Pattern) */}
          <div className="relative" ref={sortRef}>
            <button
              type="button"
              onClick={() => setSortOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={sortOpen}
              aria-label={`Sort by: ${currentSortLabel}`}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 focus-ring"
            >
              <ArrowUpDown className="h-3.5 w-3.5 text-zinc-400" />
              <span className="hidden sm:inline text-zinc-400">Sort:</span>
              <span className="font-semibold text-zinc-900">{currentSortLabel}</span>
              <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
            </button>

            {sortOpen && (
              <div
                role="listbox"
                aria-label="Sort learning websites"
                className="absolute right-0 z-20 mt-1.5 w-48 origin-top-right rounded-xl border border-zinc-200 bg-white p-1 shadow-lg ring-1 ring-black/5"
              >
                {SORT_OPTIONS.map((opt) => {
                  const selected = filters.sort === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        onUpdateFilter('sort', opt.value);
                        setSortOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors focus-ring ${
                        selected
                          ? 'bg-zinc-100 font-semibold text-zinc-950'
                          : 'font-medium text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {selected && <Check className="h-3.5 w-3.5 text-zinc-950" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Removable Active Filter Chips (Mobbin Pattern) */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-1.5">
          {filters.category !== 'all' && (
            <button
              type="button"
              onClick={() => onUpdateFilter('category', 'all')}
              className="inline-flex items-center gap-1 rounded-full border border-zinc-900 bg-zinc-900 px-2.5 py-0.5 text-[11px] font-semibold text-white hover:bg-zinc-800 focus-ring"
            >
              <span>{CATEGORY_MAP[filters.category]?.label ?? filters.category}</span>
              <X className="h-3 w-3" />
            </button>
          )}
          {filters.pricing !== 'all' && (
            <button
              type="button"
              onClick={() => onUpdateFilter('pricing', 'all')}
              className="inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-zinc-100 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-800 hover:bg-zinc-200 focus-ring"
            >
              <span>Pricing: {filters.pricing}</span>
              <X className="h-3 w-3" />
            </button>
          )}
          {filters.level !== 'all' && (
            <button
              type="button"
              onClick={() => onUpdateFilter('level', 'all')}
              className="inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-zinc-100 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-800 hover:bg-zinc-200 focus-ring"
            >
              <span>Level: {filters.level}</span>
              <X className="h-3 w-3" />
            </button>
          )}
          {filters.savedOnly && (
            <button
              type="button"
              onClick={() => onUpdateFilter('savedOnly', false)}
              className="inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-zinc-100 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-800 hover:bg-zinc-200 focus-ring"
            >
              <span>Saved only</span>
              <X className="h-3 w-3" />
            </button>
          )}
          {filters.search.trim() !== '' && (
            <button
              type="button"
              onClick={() => onUpdateFilter('search', '')}
              className="inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-zinc-100 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-800 hover:bg-zinc-200 focus-ring"
            >
              <span>“{filters.search.trim()}”</span>
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
