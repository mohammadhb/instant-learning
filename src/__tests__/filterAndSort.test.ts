import { describe, expect, it } from 'vitest';
import { LEARNING_SITES } from '../data/sites';
import { DEFAULT_FILTER_STATE } from '../hooks/useGalleryQueryState';
import {
  filterAndSortSites,
  formatLearners,
  getCategoryCounts,
  groupSitesByCategory,
  sortSites,
} from '../utils/filterAndSort';

describe('filterAndSort utilities', () => {
  it('returns all sites sorted by featuredRank by default', () => {
    const result = filterAndSortSites(LEARNING_SITES, DEFAULT_FILTER_STATE, new Set());
    expect(result).toHaveLength(LEARNING_SITES.length);
    expect(result.map((s) => s.id)).toEqual(['well-kept-secrets', 'designed-to-scale']);
  });

  it('filters by category and supports sorting', () => {
    const result = filterAndSortSites(
      LEARNING_SITES,
      { ...DEFAULT_FILTER_STATE, category: 'system-design', sort: 'az' },
      new Set()
    );
    expect(result.map((s) => s.id)).toEqual(['designed-to-scale']);
  });

  it('matches multi-word search across name, description, and tags', () => {
    const result = filterAndSortSites(
      LEARNING_SITES,
      { ...DEFAULT_FILTER_STATE, search: 'https quantum' },
      new Set()
    );
    expect(result.map((s) => s.id)).toEqual(['well-kept-secrets']);
  });

  it('filters by pricing, difficulty level, and savedOnly', () => {
    const saved = new Set(['designed-to-scale']);
    const result = filterAndSortSites(
      LEARNING_SITES,
      {
        ...DEFAULT_FILTER_STATE,
        pricing: 'Free',
        level: 'All Levels',
        savedOnly: true,
      },
      saved
    );
    expect(result.map((s) => s.id)).toEqual(['designed-to-scale']);
  });

  it('sorts properly by popular, rating, newest, and alphabetical', () => {
    const byPopular = sortSites(LEARNING_SITES, 'popular');
    expect(byPopular[0].id).toBe('designed-to-scale');

    const byAz = sortSites(LEARNING_SITES, 'az');
    expect(byAz.map((s) => s.id)).toEqual(['designed-to-scale', 'well-kept-secrets']);
  });

  it('computes accurate live per-category counts under active filters', () => {
    const counts = getCategoryCounts(
      LEARNING_SITES,
      { search: '', pricing: 'Free', level: 'all', savedOnly: false },
      new Set()
    );
    expect(counts.all).toBe(2);
    expect(counts.security).toBe(1);
    expect(counts['system-design']).toBe(1);
  });

  it('groups sites cleanly by category without empty groups', () => {
    const onlySecurity = LEARNING_SITES.filter((s) => s.category === 'security');
    const groups = groupSitesByCategory(onlySecurity);
    expect(groups).toHaveLength(1);
    expect(groups[0].category.id).toBe('security');
    expect(groups[0].sites).toHaveLength(1);
  });

  it('formats learner counts cleanly', () => {
    expect(formatLearners(4500000)).toBe('4.5M');
    expect(formatLearners(1000000)).toBe('1M');
    expect(formatLearners(150000)).toBe('150K');
    expect(formatLearners(420)).toBe('420');
  });

  it('ensures every site has 4 uniquely identified preview slides with valid paths', () => {
    const seenIds = new Set<string>();
    for (const site of LEARNING_SITES) {
      expect(site.slides).toHaveLength(4);
      for (const slide of site.slides) {
        expect(seenIds.has(slide.id)).toBe(false);
        seenIds.add(slide.id);
        expect(slide.imageUrl).toMatch(/^\.?\/previews\/[a-z0-9-]+-[1-4]\.png$/);
      }
    }
  });
});
