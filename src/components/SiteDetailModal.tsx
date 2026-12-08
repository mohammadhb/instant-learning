import { useEffect, useState } from 'react';
import { ArrowUpRight, Bookmark, Globe, Star, Users, X } from 'lucide-react';
import { CATEGORY_MAP } from '../data/sites';
import type { CategoryId, LearningSite } from '../types/learning';
import { formatLearners } from '../utils/filterAndSort';
import { BlurImage } from './BlurImage';
import { ImageCarousel } from './ImageCarousel';

interface SiteDetailModalProps {
  site: LearningSite | null;
  initialSlideIndex: number;
  isBookmarked: boolean;
  onClose: () => void;
  onToggleBookmark: (siteId: string) => void;
  onSelectCategory: (category: CategoryId) => void;
}

export function SiteDetailModal({
  site,
  initialSlideIndex,
  isBookmarked,
  onClose,
  onToggleBookmark,
  onSelectCategory,
}: SiteDetailModalProps) {
  const [activeSlide, setActiveSlide] = useState(initialSlideIndex);

  useEffect(() => {
    setActiveSlide(initialSlideIndex);
  }, [initialSlideIndex, site?.id]);

  useEffect(() => {
    if (!site) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [site, onClose]);

  if (!site) return null;

  const categoryMeta = CATEGORY_MAP[site.category];
  const currentSlide = site.slides[activeSlide] ?? site.slides[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-site-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10 dark:bg-zinc-950 dark:ring-white/10 lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close site preview"
          className="absolute right-3.5 top-3.5 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-zinc-700 shadow-sm ring-1 ring-zinc-200 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:bg-zinc-900/95 dark:text-zinc-300 dark:ring-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 focus-ring"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Large Carousel + Slide Thumbnail Strip */}
        <div className="flex flex-1 flex-col justify-between bg-[#F4F4F5] p-4 dark:bg-zinc-900 sm:p-6">
          <div>
            <ImageCarousel
              siteName={site.name}
              slides={site.slides}
              initialIndex={activeSlide}
              onSlideChange={setActiveSlide}
            />

            {currentSlide && (
              <div className="mt-3 flex items-baseline justify-between gap-3 px-1">
                <div>
                  <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {currentSlide.title}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {currentSlide.caption}
                  </p>
                </div>
                <span className="shrink-0 text-[11px] font-medium text-zinc-400 dark:text-zinc-500">
                  Swipe or click thumbnails
                </span>
              </div>
            )}
          </div>

          {/* Thumbnail Strip */}
          <div className="mt-4 grid grid-cols-4 gap-2">
            {site.slides.map((slide, idx) => {
              const selected = idx === activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Jump to preview ${idx + 1}: ${slide.title}`}
                  className={`group/thumb relative aspect-[16/10] overflow-hidden rounded-lg transition-all focus-ring ${
                    selected
                      ? 'ring-2 ring-zinc-950 ring-offset-2 ring-offset-[#F4F4F5] dark:ring-zinc-100 dark:ring-offset-zinc-900'
                      : 'opacity-70 ring-1 ring-black/10 hover:opacity-100 dark:ring-white/10'
                  }`}
                >
                  <BlurImage src={slide.imageUrl} alt={slide.title} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Site Details & Actions */}
        <div className="flex w-full flex-col justify-between overflow-y-auto border-t border-zinc-200/80 p-5 dark:border-zinc-800 sm:p-6 lg:w-[340px] lg:border-l lg:border-t-0">
          <div className="space-y-4">
            <div className="flex items-center gap-3 pr-8">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold ring-1 ring-black/5 dark:ring-white/10"
                style={{
                  backgroundColor: site.brandBg,
                  color: site.brandColor,
                }}
              >
                {site.monogram}
              </div>
              <div className="min-w-0">
                <h2
                  id="modal-site-title"
                  className="truncate text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
                >
                  {site.name}
                </h2>
                <p className="flex items-center gap-1 truncate text-xs text-zinc-500 dark:text-zinc-400">
                  <Globe className="h-3 w-3 shrink-0" />
                  {site.domain}
                </p>
              </div>
            </div>

            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{site.tagline}</p>
            <p className="text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              {site.description}
            </p>

            {/* Key Stats */}
            <div className="grid grid-cols-2 gap-2.5 rounded-xl bg-zinc-50 p-3 ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800">
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  Rating
                </span>
                <span className="mt-0.5 inline-flex items-center gap-1 text-sm font-bold text-zinc-950 dark:text-zinc-50">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {site.rating.toFixed(1)} / 5.0
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  Learners
                </span>
                <span className="mt-0.5 inline-flex items-center gap-1 text-sm font-bold text-zinc-950 dark:text-zinc-50">
                  <Users className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500" />
                  {formatLearners(site.learners)}
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  Pricing
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {site.pricing}
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  Level
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {site.level}
                </span>
              </div>
            </div>

            {/* Category + Tags */}
            <div className="space-y-2">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Category &amp; Topics
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(site.category);
                    onClose();
                  }}
                  className="rounded-full bg-zinc-950 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 focus-ring"
                >
                  {categoryMeta?.label ?? site.category}
                </button>
                {site.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:ring-1 dark:ring-zinc-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex items-center gap-2 border-t border-zinc-200/70 pt-4 dark:border-zinc-800">
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-zinc-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 focus-ring"
            >
              <span>Visit Website</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onToggleBookmark(site.id)}
              aria-pressed={isBookmarked}
              className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors focus-ring ${
                isBookmarked
                  ? 'border-zinc-950 bg-zinc-100 text-zinc-950 dark:border-zinc-100 dark:bg-zinc-800 dark:text-zinc-50'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
              <span>{isBookmarked ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
