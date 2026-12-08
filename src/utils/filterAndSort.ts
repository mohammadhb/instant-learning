import { CATEGORIES } from '../data/sites';
import type {
  CategoryId,
  CategoryMeta,
  GalleryFilterState,
  LearningSite,
  SortOption,
} from '../types/learning';

export function matchesSearch(site: LearningSite, rawQuery: string): boolean {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return true;

  const haystack = [
    site.name,
    site.domain,
    site.tagline,
    site.description,
    site.pricing,
    site.level,
    site.badge ?? '',
    ...site.tags,
  ]
    .join(' ')
    .toLowerCase();

  // Support multi-word search: every term must match somewhere in the site metadata
  const terms = query.split(/\s+/).filter(Boolean);
  return terms.every((term) => haystack.includes(term));
}

export function sortSites(sites: LearningSite[], sort: SortOption): LearningSite[] {
  const copy = [...sites];
  switch (sort) {
    case 'popular':
      return copy.sort((a, b) => b.learners - a.learners || a.featuredRank - b.featuredRank);
    case 'rating':
      return copy.sort((a, b) => b.rating - a.rating || b.learners - a.learners);
    case 'newest':
      return copy.sort((a, b) => b.addedAt.localeCompare(a.addedAt) || a.featuredRank - b.featuredRank);
    case 'az':
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case 'featured':
    default:
      return copy.sort((a, b) => a.featuredRank - b.featuredRank);
  }
}

export function filterAndSortSites(
  sites: LearningSite[],
  filters: GalleryFilterState,
  bookmarkedIds: Set<string>
): LearningSite[] {
  const filtered = sites.filter((site) => {
    if (filters.category !== 'all' && site.category !== filters.category) return false;
    if (filters.pricing !== 'all' && site.pricing !== filters.pricing) return false;
    if (filters.level !== 'all' && site.level !== filters.level) return false;
    if (filters.savedOnly && !bookmarkedIds.has(site.id)) return false;
    if (!matchesSearch(site, filters.search)) return false;
    return true;
  });

  return sortSites(filtered, filters.sort);
}

/**
 * Computes live counts per category given the current non-category filters
 * (search, pricing, level, savedOnly), so users can see how many matching
 * sites exist in each category before clicking it.
 */
export function getCategoryCounts(
  sites: LearningSite[],
  filters: Omit<GalleryFilterState, 'category' | 'sort' | 'viewMode'>,
  bookmarkedIds: Set<string>
): Record<CategoryId | 'all', number> {
  const counts: Record<string, number> = { all: 0 };
  for (const cat of CATEGORIES) {
    counts[cat.id] = 0;
  }

  for (const site of sites) {
    if (filters.pricing !== 'all' && site.pricing !== filters.pricing) continue;
    if (filters.level !== 'all' && site.level !== filters.level) continue;
    if (filters.savedOnly && !bookmarkedIds.has(site.id)) continue;
    if (!matchesSearch(site, filters.search)) continue;

    counts.all += 1;
    counts[site.category] = (counts[site.category] ?? 0) + 1;
  }

  return counts as Record<CategoryId | 'all', number>;
}

export interface CategoryGroup {
  category: CategoryMeta;
  sites: LearningSite[];
}

export function groupSitesByCategory(sites: LearningSite[]): CategoryGroup[] {
  const byCategory = new Map<CategoryId, LearningSite[]>();
  for (const site of sites) {
    const list = byCategory.get(site.category) ?? [];
    list.push(site);
    byCategory.set(site.category, list);
  }

  return CATEGORIES.map((category) => ({
    category,
    sites: byCategory.get(category.id) ?? [],
  })).filter((group) => group.sites.length > 0);
}

export function formatLearners(count: number): string {
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (count >= 1_000) {
    return `${Math.round(count / 1_000)}K`;
  }
  return String(count);
}
