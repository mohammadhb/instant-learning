import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import type { SiteSlide } from '../types/learning';
import { BlurImage } from './BlurImage';

interface ImageCarouselProps {
  siteName: string;
  slides: SiteSlide[];
  initialIndex?: number;
  aspectClass?: string;
  onExpand?: (activeIndex: number) => void;
  onSlideChange?: (index: number) => void;
  topLeftSlot?: React.ReactNode;
  topRightExtraSlot?: React.ReactNode;
}

export function ImageCarousel({
  siteName,
  slides,
  initialIndex = 0,
  aspectClass = 'aspect-[16/10]',
  onExpand,
  onSlideChange,
  topLeftSlot,
  topRightExtraSlot,
}: ImageCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const isProgrammaticScroll = useRef(false);
  const dragStartX = useRef<number | null>(null);
  const didDrag = useRef(false);

  const total = slides.length;
  const clampedIndex = Math.max(0, Math.min(activeIndex, total - 1));
  const currentSlide = slides[clampedIndex];

  const scrollToSlide = useCallback(
    (index: number, behavior: ScrollBehavior = 'smooth') => {
      const next = Math.max(0, Math.min(index, total - 1));
      setActiveIndex(next);
      onSlideChange?.(next);

      const el = trackRef.current;
      if (!el) return;
      isProgrammaticScroll.current = true;
      el.scrollTo({
        left: next * el.clientWidth,
        behavior,
      });
      window.setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 320);
    },
    [total, onSlideChange]
  );

  useEffect(() => {
    setActiveIndex(initialIndex);
    const el = trackRef.current;
    if (el && el.clientWidth > 0) {
      el.scrollTo({ left: initialIndex * el.clientWidth, behavior: 'auto' });
    }
  }, [initialIndex]);

  const handleScroll = useCallback(() => {
    if (isProgrammaticScroll.current) return;
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    const bounded = Math.max(0, Math.min(idx, total - 1));
    if (bounded !== activeIndex) {
      setActiveIndex(bounded);
      onSlideChange?.(bounded);
    }
  }, [activeIndex, total, onSlideChange]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragStartX.current = e.clientX;
    didDrag.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const deltaX = e.clientX - dragStartX.current;
    dragStartX.current = null;

    if (Math.abs(deltaX) > 40) {
      didDrag.current = true;
      if (deltaX < 0 && clampedIndex < total - 1) {
        scrollToSlide(clampedIndex + 1);
      } else if (deltaX > 0 && clampedIndex > 0) {
        scrollToSlide(clampedIndex - 1);
      }
      window.setTimeout(() => {
        didDrag.current = false;
      }, 150);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (clampedIndex < total - 1) scrollToSlide(clampedIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (clampedIndex > 0) scrollToSlide(clampedIndex - 1);
    }
  };

  return (
    <div
      className="group/carousel relative select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label={`${siteName} preview gallery`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* Horizontal Scroll-Snap Track with Blur-Up Lazy Images */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartX.current = null;
        }}
        className={`flex w-full overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar rounded-xl bg-zinc-200/70 ring-1 ring-black/5 dark:bg-zinc-800 dark:ring-white/10 ${aspectClass}`}
      >
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${total}: ${slide.title}`}
            className="relative h-full w-full min-w-full shrink-0 snap-start snap-always overflow-hidden"
          >
            <BlurImage
              src={slide.imageUrl}
              alt={`${siteName} — ${slide.title}: ${slide.caption}`}
              onClick={() => {
                if (!didDrag.current) onExpand?.(idx);
              }}
              className={onExpand ? 'cursor-zoom-in' : ''}
            />
          </div>
        ))}
      </div>

      {/* Top-Left Slot */}
      {topLeftSlot && (
        <div className="pointer-events-none absolute left-2.5 top-2.5 z-10 flex items-center gap-1.5">
          {topLeftSlot}
        </div>
      )}

      {/* Top-Right Counter Pill + Expand / Bookmark actions */}
      <div className="absolute right-2.5 top-2.5 z-10 flex items-center gap-1.5">
        <span
          className="pointer-events-none rounded-full bg-zinc-950/75 px-2 py-0.5 text-[11px] font-medium tabular-nums text-white backdrop-blur-md"
          aria-live="polite"
        >
          {clampedIndex + 1}/{total}
        </span>
        {onExpand && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExpand(clampedIndex);
            }}
            aria-label={`Expand ${siteName} gallery`}
            title="Expand preview"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-950/70 text-white opacity-0 backdrop-blur-md transition-all hover:bg-zinc-950 group-hover/carousel:opacity-100 focus-visible:opacity-100 focus-ring"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        )}
        {topRightExtraSlot}
      </div>

      {/* Floating Previous Button */}
      {clampedIndex > 0 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            scrollToSlide(clampedIndex - 1);
          }}
          aria-label={`Previous image for ${siteName}`}
          className="absolute left-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-zinc-900 shadow-md ring-1 ring-black/10 transition-all hover:scale-105 hover:bg-white dark:bg-zinc-900/95 dark:text-zinc-100 dark:ring-white/15 dark:hover:bg-zinc-900 sm:opacity-0 sm:group-hover/carousel:opacity-100 focus-visible:opacity-100 focus-ring"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      )}

      {/* Floating Next Button */}
      {clampedIndex < total - 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            scrollToSlide(clampedIndex + 1);
          }}
          aria-label={`Next image for ${siteName}`}
          className="absolute right-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-zinc-900 shadow-md ring-1 ring-black/10 transition-all hover:scale-105 hover:bg-white dark:bg-zinc-900/95 dark:text-zinc-100 dark:ring-white/15 dark:hover:bg-zinc-900 sm:opacity-0 sm:group-hover/carousel:opacity-100 focus-visible:opacity-100 focus-ring"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      )}

      {/* Bottom Slide Title Caption */}
      {currentSlide && (
        <div className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 max-w-[55%] truncate rounded-full bg-zinc-950/70 px-2.5 py-0.5 text-[11px] font-medium text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover/carousel:opacity-100">
          {currentSlide.title}
        </div>
      )}

      {/* Bottom-Center Pagination Dots */}
      <div
        className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-zinc-950/55 px-2 py-1 backdrop-blur-md"
        role="tablist"
        aria-label={`${siteName} slide indicators`}
      >
        {slides.map((slide, idx) => {
          const isActive = idx === clampedIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`View slide ${idx + 1}: ${slide.title}`}
              onClick={(e) => {
                e.stopPropagation();
                scrollToSlide(idx);
              }}
              className={`h-1.5 rounded-full transition-all duration-200 focus-ring ${
                isActive ? 'w-4 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
