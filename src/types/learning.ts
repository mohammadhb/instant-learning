export type CategoryId =
  | 'system-design'
  | 'simulators'
  | 'algorithms'
  | 'hardware-3d'
  | 'security'
  | 'databases'
  | 'dev-tools'
  | 'explorables';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
  accent: string;
}

export type PricingModel = 'Free' | 'Freemium' | 'Paid';
export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';

export type SortOption = 'featured' | 'popular' | 'rating' | 'newest' | 'az';
export type ViewMode = 'grid' | 'grouped';

export interface SiteSlide {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  variant: 'hero' | 'workspace' | 'curriculum' | 'community';
}

export interface LearningSite {
  id: string;
  name: string;
  domain: string;
  url: string;
  tagline: string;
  description: string;
  category: CategoryId;
  pricing: PricingModel;
  level: DifficultyLevel;
  rating: number;
  learners: number;
  addedAt: string; // YYYY-MM-DD
  featuredRank: number;
  badge?: string;
  tags: string[];
  brandColor: string;
  brandBg: string;
  monogram: string;
  slides: SiteSlide[];
}

export interface GalleryFilterState {
  search: string;
  category: CategoryId | 'all';
  pricing: PricingModel | 'all';
  level: DifficultyLevel | 'all';
  sort: SortOption;
  savedOnly: boolean;
  viewMode: ViewMode;
}
