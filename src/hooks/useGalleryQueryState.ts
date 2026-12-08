import { useCallback, useEffect, useState } from 'react';
import { CATEGORIES } from '../data/sites';
import type {
  CategoryId,
  DifficultyLevel,
  GalleryFilterState,
  PricingModel,
  SortOption,
  ViewMode,
} from '../types/learning';

const VALID_CATEGORIES = new Set<string>(['all', ...CATEGORIES.map((c) => c.id)]);
const VALID_PRICING = new Set<string>(['all', 'Free', 'Freemium', 'Paid']);
const VALID_LEVELS = new Set<string>(['all', 'Beginner', 'Intermediate', 'Advanced', 'All Levels']);
const VALID_SORTS = new Set<string>(['featured', 'popular', 'rating', 'newest', 'az']);
const VALID_VIEWS = new Set<string>(['grid', 'grouped']);

export const DEFAULT_FILTER_STATE: GalleryFilterState = {
  search: '',
  category: 'all',
  pricing: 'all',
  level: 'all',
  sort: 'featured',
  savedOnly: false,
  viewMode: 'grid',
};

function parseStateFromUrl(): GalleryFilterState {
  if (typeof window === 'undefined') return DEFAULT_FILTER_STATE;
  const params = new URLSearchParams(window.location.search);

  const rawCat = params.get('category') ?? 'all';
  const rawPricing = params.get('pricing') ?? 'all';
  const rawLevel = params.get('level') ?? 'all';
  const rawSort = params.get('sort') ?? 'featured';
  const rawView = params.get('view') ?? 'grid';

  return {
    search: params.get('q') ?? '',
    category: (VALID_CATEGORIES.has(rawCat) ? rawCat : 'all') as CategoryId | 'all',
    pricing: (VALID_PRICING.has(rawPricing) ? rawPricing : 'all') as PricingModel | 'all',
    level: (VALID_LEVELS.has(rawLevel) ? rawLevel : 'all') as DifficultyLevel | 'all',
    sort: (VALID_SORTS.has(rawSort) ? rawSort : 'featured') as SortOption,
    savedOnly: params.get('saved') === '1',
    viewMode: (VALID_VIEWS.has(rawView) ? rawView : 'grid') as ViewMode,
  };
}

export function useGalleryQueryState() {
  const [filters, setFilters] = useState<GalleryFilterState>(parseStateFromUrl);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams();
    if (filters.search.trim()) params.set('q', filters.search.trim());
    if (filters.category !== 'all') params.set('category', filters.category);
    if (filters.pricing !== 'all') params.set('pricing', filters.pricing);
    if (filters.level !== 'all') params.set('level', filters.level);
    if (filters.sort !== 'featured') params.set('sort', filters.sort);
    if (filters.savedOnly) params.set('saved', '1');
    if (filters.viewMode !== 'grid') params.set('view', filters.viewMode);

    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);
  }, [filters]);

  const updateFilter = useCallback(
    <K extends keyof GalleryFilterState>(key: K, value: GalleryFilterState[K]) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const resetFilters = useCallback(() => {
    setFilters((prev) => ({
      ...DEFAULT_FILTER_STATE,
      viewMode: prev.viewMode,
    }));
  }, []);

  return {
    filters,
    updateFilter,
    resetFilters,
  };
}
