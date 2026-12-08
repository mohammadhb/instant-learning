import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CategoryBar } from './components/CategoryBar';
import { EmptyState } from './components/EmptyState';
import { FilterToolbar } from './components/FilterToolbar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SiteCard } from './components/SiteCard';
import { SiteDetailModal } from './components/SiteDetailModal';
import { CATEGORY_MAP, LEARNING_SITES } from './data/sites';
import { useBookmarks } from './hooks/useBookmarks';
import { useGalleryQueryState } from './hooks/useGalleryQueryState';
import type { LearningSite } from './types/learning';
import {
  filterAndSortSites,
  getCategoryCounts,
  groupSitesByCategory,
} from './utils/filterAndSort';

export function App() {
  const { filters, updateFilter, resetFilters } = useGalleryQueryState();
  const { bookmarkedIds, bookmarkCount, toggleBookmark } = useBookmarks();
  const searchInputRef = useRef<HTMLInputElement>(null);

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

  const activeCategoryMeta =
    filters.category !== 'all' ? CATEGORY_MAP[filters.category] : null;

  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-950">
      <Header
        search={filters.search}
        onSearchChange={(val) => updateFilter('search', val)}
        savedOnly={filters.savedOnly}
        bookmarkCount={bookmarkCount}
        onToggleSavedOnly={() => updateFilter('savedOnly', !filters.savedOnly)}
        onResetHome={resetFilters}
        searchInputRef={searchInputRef}
      />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pt-6 sm:px-6 lg:px-8">
        {/* Compact Editorial Intro / Active Category Heading */}
        <section className="mb-5">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-[28px]">
                {activeCategoryMeta
                  ? activeCategoryMeta.label
                  : 'Discover the best websites for learning'}
              </h1>
              <p className="mt-1 max-w-2xl text-sm text-zinc-500">
                {activeCategoryMeta
                  ? activeCategoryMeta.description
                  : 'Browse curated interactive learning platforms. Swipe through each site’s multi-photo preview right on the card, filter by category, and sort your way.'}
              </p>
            </div>
          </div>
        </section>

        {/* Category Pill Bar */}
        <section className="mb-4">
          <CategoryBar
            selectedCategory={filters.category}
            counts={categoryCounts}
            onSelectCategory={(cat) => updateFilter('category', cat)}
          />
        </section>

        {/* Filter & Sort Toolbar */}
        <section className="mb-7">
          <FilterToolbar
            filters={filters}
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
                        className="text-lg font-bold tracking-tight text-zinc-950"
                      >
                        {category.label}
                      </h2>
                      <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-semibold tabular-nums text-zinc-600">
                        {sites.length}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-500">{category.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => updateFilter('category', category.id)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-ring"
                  >
                    <span>Explore {category.shortLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-x-6 gap-y-9 md:grid-cols-2 xl:grid-cols-3">
                  {sites.map((site) => (
                    <SiteCard
                      key={site.id}
                      site={site}
                      isBookmarked={bookmarkedIds.has(site.id)}
                      onToggleBookmark={toggleBookmark}
                      onSelectCategory={(cat) => updateFilter('category', cat)}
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
            className="grid grid-cols-1 gap-x-6 gap-y-9 md:grid-cols-2 xl:grid-cols-3"
            data-testid="grid-gallery"
          >
            {visibleSites.map((site) => (
              <SiteCard
                key={site.id}
                site={site}
                isBookmarked={bookmarkedIds.has(site.id)}
                onToggleBookmark={toggleBookmark}
                onSelectCategory={(cat) => updateFilter('category', cat)}
                onOpenDetail={(selected, slideIndex) =>
                  setModalState({ site: selected, slideIndex })
                }
              />
            ))}
          </div>
        )}
      </main>

      <Footer />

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
