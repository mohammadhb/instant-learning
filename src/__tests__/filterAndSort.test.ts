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
  it('returns all 27 sites sorted by featuredRank by default', () => {
    const result = filterAndSortSites(LEARNING_SITES, DEFAULT_FILTER_STATE, new Set());
    expect(result).toHaveLength(27);
    for (let i = 1; i < result.length; i++) {
      expect(result[i - 1].featuredRank).toBeLessThanOrEqual(result[i].featuredRank);
    }
  });

  it('filters by Simulators category and supports per-category sorting', () => {
    const result = filterAndSortSites(
      LEARNING_SITES,
      { ...DEFAULT_FILTER_STATE, category: 'simulators', sort: 'az' },
      new Set()
    );
    expect(result.map((s) => s.id)).toEqual([
      'fable-rover',
      'systemdesignsimulator',
      'techviz',
    ]);
  });

  it('matches multi-word search across name, description, and tags', () => {
    const result = filterAndSortSites(
      LEARNING_SITES,
      { ...DEFAULT_FILTER_STATE, search: 'mars rover' },
      new Set()
    );
    expect(result.map((s) => s.id)).toEqual(['fable-rover']);
  });

  it('filters by pricing, difficulty level, and savedOnly', () => {
    const saved = new Set(['well-structured-queries', 'designed-to-scale']);
    const result = filterAndSortSites(
      LEARNING_SITES,
      {
        ...DEFAULT_FILTER_STATE,
        pricing: 'Free',
        level: 'Beginner',
        savedOnly: true,
      },
      saved
    );
    expect(result.map((s) => s.id)).toEqual(['well-structured-queries']);
  });

  it('sorts properly by popular and alphabetical', () => {
    const byPopular = sortSites(LEARNING_SITES, 'popular');
    expect(byPopular[0].learners).toBeGreaterThanOrEqual(byPopular[1].learners);

    const byAz = sortSites(LEARNING_SITES, 'az');
    expect(byAz[0].id).toBe('backcountry-101');
  });

  it('computes accurate live per-category counts under active filters', () => {
    const counts = getCategoryCounts(
      LEARNING_SITES,
      { search: '', pricing: 'Free', level: 'all', savedOnly: false },
      new Set()
    );
    expect(counts.all).toBe(27);
    expect(counts['system-design']).toBe(6);
    expect(counts.simulators).toBe(3);
    expect(counts.algorithms).toBe(3);
    expect(counts['hardware-3d']).toBe(6);
    expect(counts.security).toBe(1);
    expect(counts.databases).toBe(2);
    expect(counts['dev-tools']).toBe(2);
    expect(counts.explorables).toBe(4);
  });

  it('groups sites cleanly by category without empty groups', () => {
    const onlySimulators = LEARNING_SITES.filter((s) => s.category === 'simulators');
    const groups = groupSitesByCategory(onlySimulators);
    expect(groups).toHaveLength(1);
    expect(groups[0].category.id).toBe('simulators');
    expect(groups[0].sites).toHaveLength(3);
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
