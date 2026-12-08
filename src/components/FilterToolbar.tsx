import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { LayoutGrid, Layers, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/sites';
import type {
  CategoryId,
  DifficultyLevel,
  GalleryFilterState,
  PricingModel,
  SortOption,
  ViewMode,
} from '../types/learning';
import { Dropdown, type DropdownOption } from './Dropdown';

interface FilterToolbarProps {
  filters: GalleryFilterState;
  counts: Record<CategoryId | 'all', number>;
  totalResults: number;
  onUpdateFilter: <K extends keyof GalleryFilterState>(
    key: K,
    value: GalleryFilterState[K]
  ) => void;
  onResetFilters: () => void;
}

const SORT_OPTIONS: DropdownOption<SortOption>[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest Added' },
  { value: 'az', label: 'Alphabetical (A–Z)' },
];

const PRICING_OPTIONS: DropdownOption<PricingModel | 'all'>[] = [
  { value: 'all', label: 'All Pricing' },
  { value: 'Free', label: 'Free' },
  { value: 'Freemium', label: 'Freemium' },
  { value: 'Paid', label: 'Paid' },
];

const LEVEL_OPTIONS: DropdownOption<DifficultyLevel | 'all'>[] = [
  { value: 'all', label: 'Any Level' },
  { value: 'Beginner', label: 'Beginner' },
  { value: 'Intermediate', label: 'Intermediate' },
  { value: 'Advanced', label: 'Advanced' },
  { value: 'All Levels', label: 'All Levels' },
];

export function FilterToolbar({
  filters,
  counts,
  totalResults,
  onUpdateFilter,
  onResetFilters,
}: FilterToolbarProps) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filtersRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });
  const [pillAnimated, setPillAnimated] = useState(false);

  const measureActivePill = useCallback(
    (animate: boolean) => {
      const btn = tabRefs.current[filters.category];
      if (!btn || btn.offsetWidth === 0) return;
      setPillAnimated(animate);
      setPillStyle({
        left: btn.offsetLeft,
        width: btn.offsetWidth,
        ready: true,
      });
    },
    [filters.category]
  );

  useLayoutEffect(() => {
    measureActivePill(pillStyle.ready);
    const btn = tabRefs.current[filters.category];
    if (btn && typeof btn.scrollIntoView === 'function') {
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.category]);

  useEffect(() => {
    const onResize = () => measureActivePill(false);
    window.addEventListener('resize', onResize);
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && navRef.current) {
      observer = new ResizeObserver(() => measureActivePill(false));
      observer.observe(navRef.current);
    }
    return () => {
      window.removeEventListener('resize', onResize);
      observer?.disconnect();
    };
  }, [measureActivePill]);

  useEffect(() => {
    if (!filtersOpen) return;
    function handleOutsideClick(e: MouseEvent) {
      if (filtersRef.current && !filtersRef.current.contains(e.target as Node)) {
        setFiltersOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [filtersOpen]);

  const currentSortLabel =
    SORT_OPTIONS.find((opt) => opt.value === filters.sort)?.label ?? 'Featured';

  const popoverFilterCount =
    (filters.pricing !== 'all' ? 1 : 0) +
    (filters.level !== 'all' ? 1 : 0) +
    (filters.viewMode === 'grouped' && filters.category === 'all' ? 1 : 0);

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.category !== 'all' ||
    filters.pricing !== 'all' ||
    filters.level !== 'all' ||
    filters.savedOnly;

  return (
    <div className="flex flex-col gap-3">
      {/* Unified Single-Row Toolbar: Custom Sort Dropdown left, Category tabs center, Filters popover right */}
      <div className="flex items-center justify-between gap-3">
        {/* Left: Custom Sort Dropdown */}
        <div className="shrink-0">
          <Dropdown
            value={filters.sort}
            options={SORT_OPTIONS}
            onChange={(val) => onUpdateFilter('sort', val)}
            ariaLabel={`Sort by: ${currentSortLabel}`}
            listboxLabel="Sort learning websites"
            variant="pill"
            align="left"
            menuWidthClass="w-48"
          />
        </div>

        {/* Center: Scrollable Category Tabs with Sliding Active Pill */}
        <nav
          ref={navRef}
          aria-label="Learning categories"
          className="no-scrollbar relative flex min-w-0 flex-1 items-center justify-start gap-1 overflow-x-auto py-0.5 lg:justify-center"
        >
          <span
            aria-hidden="true"
            data-testid="category-active-pill"
            className="pointer-events-none absolute top-0.5 bottom-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 motion-reduce:transition-none"
            style={{
              left: 0,
              width: `${pillStyle.width}px`,
              transform: `translateX(${pillStyle.left}px)`,
              opacity: pillStyle.ready ? 1 : 0,
              transition: pillAnimated
                ? 'transform 320ms cubic-bezier(0.32, 0.72, 0, 1), width 320ms cubic-bezier(0.32, 0.72, 0, 1)'
                : 'none',
            }}
          />

          <button
            ref={(el) => {
              tabRefs.current.all = el;
            }}
            type="button"
            onClick={() => onUpdateFilter('category', 'all')}
            aria-pressed={filters.category === 'all'}
            className={`relative z-10 shrink-0 rounded-full px-3.5 py-1.5 text-[13px] transition-colors focus-ring ${
              filters.category === 'all'
                ? `${pillStyle.ready ? '' : 'bg-zinc-100 dark:bg-zinc-800'} font-semibold text-zinc-950 dark:text-zinc-50`
                : 'font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            Discover
          </button>

          {CATEGORIES.map((category) => {
            const isActive = filters.category === category.id;
            const count = counts[category.id] ?? 0;
            return (
              <button
                key={category.id}
                ref={(el) => {
                  tabRefs.current[category.id] = el;
                }}
                type="button"
                onClick={() => onUpdateFilter('category', category.id)}
                aria-pressed={isActive}
                title={`${category.label} (${count})`}
                className={`relative z-10 shrink-0 rounded-full px-3.5 py-1.5 text-[13px] transition-colors focus-ring ${
                  isActive
                    ? `${pillStyle.ready ? '' : 'bg-zinc-100 dark:bg-zinc-800'} font-semibold text-zinc-950 dark:text-zinc-50`
                    : 'font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {category.shortLabel}
              </button>
            );
          })}
        </nav>

        {/* Right: Filters Popover Trigger (uses custom Dropdown components inside) */}
        <div className="relative shrink-0" ref={filtersRef}>
          <button
            type="button"
            onClick={() => setFiltersOpen((prev) => !prev)}
            aria-expanded={filtersOpen}
            aria-haspopup="true"
            className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-semibold transition-colors focus-ring ${
              popoverFilterCount > 0 || filtersOpen
                ? 'border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                : 'border-zinc-200 bg-white text-zinc-950 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-800'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Filters</span>
            {popoverFilterCount > 0 && (
              <span className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-white/20 px-1 text-[10px] font-bold tabular-nums dark:bg-zinc-950/15">
                {popoverFilterCount}
              </span>
            )}
          </button>

          {filtersOpen && (
            <div className="absolute right-0 z-20 mt-2 w-72 origin-top-right rounded-2xl border border-zinc-200 bg-white p-4 shadow-xl ring-1 ring-black/5 dark:border-zinc-800 dark:bg-zinc-900 dark:ring-white/5">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
                <span className="text-xs font-semibold text-zinc-950 dark:text-zinc-50">
                  Filter &amp; Layout
                </span>
                <span className="text-[11px] font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
                  {totalResults} {totalResults === 1 ? 'site' : 'sites'}
                </span>
              </div>

              <div className="mt-3 space-y-3.5">
                {/* Difficulty Level Custom Dropdown */}
                <div>
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Difficulty Level
                  </span>
                  <Dropdown
                    value={filters.level}
                    options={LEVEL_OPTIONS}
                    onChange={(val) => onUpdateFilter('level', val)}
                    ariaLabel="Filter by difficulty level"
                    listboxLabel="Difficulty level options"
                    variant="field"
                  />
                </div>

                {/* Pricing Custom Dropdown */}
                <div>
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Pricing
                  </span>
                  <Dropdown
                    value={filters.pricing}
                    options={PRICING_OPTIONS}
                    onChange={(val) => onUpdateFilter('pricing', val)}
                    ariaLabel="Filter by pricing"
                    listboxLabel="Pricing options"
                    variant="field"
                  />
                </div>

                {/* Layout Mode (when browsing All) */}
                {filters.category === 'all' && (
                  <div>
                    <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Layout
                    </span>
                    <div
                      className="grid grid-cols-2 gap-1.5 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-950"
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
                            className={`inline-flex h-8 items-center justify-center gap-1.5 rounded-md text-xs font-semibold transition-all focus-ring ${
                              active
                                ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={() => {
                      onResetFilters();
                      setFiltersOpen(false);
                    }}
                    className="w-full rounded-lg border border-zinc-200 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 focus-ring"
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Removable Active Filter Chips + Count */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {filters.category !== 'all' && (
              <button
                type="button"
                onClick={() => onUpdateFilter('category', 'all')}
                className="inline-flex items-center gap-1 rounded-full bg-zinc-950 px-2.5 py-0.5 text-[11px] font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 focus-ring"
              >
                <span>{CATEGORY_MAP[filters.category]?.label ?? filters.category}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {filters.level !== 'all' && (
              <button
                type="button"
                onClick={() => onUpdateFilter('level', 'all')}
                className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-800 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 focus-ring"
              >
                <span>Level: {filters.level}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {filters.pricing !== 'all' && (
              <button
                type="button"
                onClick={() => onUpdateFilter('pricing', 'all')}
                className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-800 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 focus-ring"
              >
                <span>Pricing: {filters.pricing}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {filters.savedOnly && (
              <button
                type="button"
                onClick={() => onUpdateFilter('savedOnly', false)}
                className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-800 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 focus-ring"
              >
                <span>Saved only</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {filters.search.trim() !== '' && (
              <button
                type="button"
                onClick={() => onUpdateFilter('search', '')}
                className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-800 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 focus-ring"
              >
                <span>“{filters.search.trim()}”</span>
                <X className="h-3 w-3" />
              </button>
            )}
            <button
              type="button"
              onClick={onResetFilters}
              className="rounded px-2 py-0.5 text-[11px] font-medium text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 focus-ring"
            >
              Clear all
            </button>
          </div>

          <span
            className="text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400"
            data-testid="results-count"
          >
            Showing <strong className="font-semibold text-zinc-900 dark:text-zinc-100">{totalResults}</strong>{' '}
            {totalResults === 1 ? 'site' : 'sites'}
          </span>
        </div>
      )}

      {!hasActiveFilters && (
        <span className="sr-only" data-testid="results-count">
          Showing {totalResults} {totalResults === 1 ? 'site' : 'sites'}
        </span>
      )}
    </div>
  );
}
