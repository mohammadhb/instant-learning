import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { EmptyState } from './components/EmptyState';
import { FilterToolbar } from './components/FilterToolbar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SiteCard } from './components/SiteCard';
import { SiteDetailModal } from './components/SiteDetailModal';
import { SplashScreen } from './components/SplashScreen';
import { CATEGORIES, LEARNING_SITES } from './data/sites';
import { useBookmarks } from './hooks/useBookmarks';
import { useGalleryQueryState } from './hooks/useGalleryQueryState';
import { useGitHubStats } from './hooks/useGitHubStats';
import { useTheme } from './hooks/useTheme';
import type { LearningSite } from './types/learning';
import {
  filterAndSortSites,
  getCategoryCounts,
  groupSitesByCategory,
} from './utils/filterAndSort';

const CATEGORY_ORDER: string[] = ['all', ...CATEGORIES.map((c) => c.id)];

export function App() {
  const { filters, updateFilter, resetFilters } = useGalleryQueryState();
  const { bookmarkedIds, bookmarkCount, toggleBookmark } = useBookmarks();
  const { isDark, toggleTheme } = useTheme();
  const githubStats = useGitHubStats();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [categoryMotion, setCategoryMotion] = useState<{
    direction: 'next' | 'prev';
    transitionKey: number;
  }>({ direction: 'next', transitionKey: 0 });
  const prevCategoryRef = useRef(filters.category);

  useEffect(() => {
    if (prevCategoryRef.current !== filters.category) {
      const prevIdx = CATEGORY_ORDER.indexOf(prevCategoryRef.current);
      const nextIdx = CATEGORY_ORDER.indexOf(filters.category);
      setCategoryMotion((prev) => ({
        direction: nextIdx >= prevIdx ? 'next' : 'prev',
        transitionKey: prev.transitionKey + 1,
      }));
      prevCategoryRef.current = filters.category;
    }
  }, [filters.category]);

  const [modalState, setModalState] = useState<{
    site: LearningSite | null;
    slideIndex: number;
  }>({ site: null, slideIndex: 0 });

  // Global "/" shortcut to focus search bar (when not typing in an input)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const categoryCounts = useMemo(
    () =>
      getCategoryCounts(
        LEARNING_SITES,
        {
          search: filters.search,
          pricing: filters.pricing,
          level: filters.level,
          savedOnly: filters.savedOnly,
        },
        bookmarkedIds
      ),
    [filters.search, filters.pricing, filters.level, filters.savedOnly, bookmarkedIds]
  );

  const visibleSites = useMemo(
    () => filterAndSortSites(LEARNING_SITES, filters, bookmarkedIds),
    [filters, bookmarkedIds]
  );

  const groupedSections = useMemo(() => {
    if (filters.category !== 'all' || filters.viewMode !== 'grouped') return [];
    return groupSitesByCategory(visibleSites);
  }, [filters.category, filters.viewMode, visibleSites]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-950 transition-colors dark:bg-zinc-950 dark:text-zinc-50">
      <SplashScreen />

      <Header
        search={filters.search}
        totalSites={LEARNING_SITES.length}
        category={filters.category}
        onSearchChange={(val) => updateFilter('search', val)}
        onCategoryChange={(cat) => updateFilter('category', cat)}
        savedOnly={filters.savedOnly}
        bookmarkCount={bookmarkCount}
        onToggleSavedOnly={() => updateFilter('savedOnly', !filters.savedOnly)}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        githubStats={githubStats}
        onResetHome={resetFilters}
        searchInputRef={searchInputRef}
      />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pt-5 sm:px-6 lg:px-9">
        <h1 className="sr-only">
          Instant Learning — Curated Gallery of Interactive Learning Websites
        </h1>

        {/* Single-Row Toolbar: Custom Sort Dropdown + Category Tabs + Filters Popover */}
        <section className="mb-6">
          <FilterToolbar
            filters={filters}
            counts={categoryCounts}
            totalResults={visibleSites.length}
            onUpdateFilter={updateFilter}
            onResetFilters={resetFilters}
          />
        </section>

        {/* Gallery Results */}
        {visibleSites.length === 0 ? (
          <EmptyState savedOnly={filters.savedOnly} onReset={resetFilters} />
        ) : filters.category === 'all' && filters.viewMode === 'grouped' ? (
          <div className="space-y-12" data-testid="grouped-gallery">
            {groupedSections.map(({ category, sites }) => (
              <section key={category.id} aria-labelledby={`section-${category.id}`}>
                <div className="mb-4 flex items-end justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: category.accent }}
                        aria-hidden="true"
                      />
                      <h2
                        id={`section-${category.id}`}
                        className="text-base font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
                      >
                        {category.label}
                      </h2>
                      <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-semibold tabular-nums text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                        {sites.length}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                      {category.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => updateFilter('category', category.id)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 focus-ring"
                  >
                    <span>Explore {category.shortLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {sites.map((site) => (
                    <SiteCard
                      key={site.id}
                      site={site}
                      isBookmarked={bookmarkedIds.has(site.id)}
                      onToggleBookmark={toggleBookmark}
                      onOpenDetail={(selected, slideIndex) =>
                        setModalState({ site: selected, slideIndex })
                      }
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div
            key={`${filters.category}-${categoryMotion.transitionKey}`}
            className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            data-testid="grid-gallery"
            data-slide-direction={categoryMotion.transitionKey > 0 ? categoryMotion.direction : 'none'}
          >
            {visibleSites.map((site, idx) => (
              <div
                key={site.id}
                className={
                  categoryMotion.transitionKey > 0
                    ? categoryMotion.direction === 'next'
                      ? 'animate-category-slide-next'
                      : 'animate-category-slide-prev'
                    : undefined
                }
                style={
                  categoryMotion.transitionKey > 0
                    ? { animationDelay: `${Math.min(idx, 7) * 24}ms` }
                    : undefined
                }
              >
                <SiteCard
                  site={site}
                  isBookmarked={bookmarkedIds.has(site.id)}
                  onToggleBookmark={toggleBookmark}
                  onOpenDetail={(selected, slideIndex) =>
                    setModalState({ site: selected, slideIndex })
                  }
                />
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer githubStats={githubStats} />

      <SiteDetailModal
        site={modalState.site}
        initialSlideIndex={modalState.slideIndex}
        isBookmarked={modalState.site ? bookmarkedIds.has(modalState.site.id) : false}
        onClose={() => setModalState({ site: null, slideIndex: 0 })}
        onToggleBookmark={toggleBookmark}
        onSelectCategory={(cat) => updateFilter('category', cat)}
      />
    </div>
  );
}

export default App;
