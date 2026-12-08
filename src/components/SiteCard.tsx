import { ArrowUpRight, Bookmark, Star, Users } from 'lucide-react';
import { CATEGORY_MAP } from '../data/sites';
import type { CategoryId, LearningSite } from '../types/learning';
import { formatLearners } from '../utils/filterAndSort';
import { ImageCarousel } from './ImageCarousel';

interface SiteCardProps {
  site: LearningSite;
  isBookmarked: boolean;
  onToggleBookmark: (siteId: string) => void;
  onSelectCategory: (category: CategoryId) => void;
  onOpenDetail: (site: LearningSite, slideIndex: number) => void;
}

const PRICING_STYLES: Record<LearningSite['pricing'], string> = {
  Free: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
  Freemium: 'bg-sky-50 text-sky-700 ring-sky-600/15',
  Paid: 'bg-amber-50 text-amber-700 ring-amber-600/15',
};

export function SiteCard({
  site,
  isBookmarked,
  onToggleBookmark,
  onSelectCategory,
  onOpenDetail,
}: SiteCardProps) {
  const categoryMeta = CATEGORY_MAP[site.category];

  return (
    <article
      className="group flex flex-col"
      data-testid={`site-card-${site.id}`}
    >
      {/* Mobbin-style Neutral Rounded Showcase Frame */}
      <div className="rounded-2xl bg-[#F4F4F5] p-2.5 transition-colors duration-200 group-hover:bg-[#ECECEF] sm:p-3">
        <ImageCarousel
          siteName={site.name}
          slides={site.slides}
          onExpand={(slideIdx) => onOpenDetail(site, slideIdx)}
          topLeftSlot={
            site.badge ? (
              <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-900 shadow-sm ring-1 ring-black/5">
                {site.badge}
              </span>
            ) : null
          }
          topRightExtraSlot={
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleBookmark(site.id);
              }}
              aria-label={isBookmarked ? `Remove ${site.name} from saved` : `Save ${site.name}`}
              aria-pressed={isBookmarked}
              title={isBookmarked ? 'Saved' : 'Save site'}
              className={`flex h-7 w-7 items-center justify-center rounded-full backdrop-blur-md transition-all focus-ring ${
                isBookmarked
                  ? 'bg-zinc-950 text-white shadow-sm'
                  : 'bg-zinc-950/70 text-white opacity-90 hover:bg-zinc-950 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          }
        />
      </div>

      {/* Card Footer Metadata (Mobbin Sites + Fresha hierarchy) */}
      <div className="mt-3 flex flex-col gap-2 px-0.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            {/* Crisp Site Monogram Badge */}
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold tracking-tight ring-1 ring-black/5"
              style={{
                backgroundColor: site.brandBg,
                color: site.brandColor,
              }}
              aria-hidden="true"
            >
              {site.monogram}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onOpenDetail(site, 0)}
                  className="truncate text-left text-[15px] font-semibold tracking-tight text-zinc-950 hover:underline focus-ring rounded"
                >
                  {site.name}
                </button>
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${site.name} website`}
                  title={`Open ${site.domain}`}
                  className="shrink-0 text-zinc-400 transition-colors hover:text-zinc-900 focus-ring rounded"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <p className="truncate text-xs text-zinc-500">{site.tagline}</p>
            </div>
          </div>

          {/* Rating Pill */}
          <div
            className="flex shrink-0 items-center gap-1 pt-0.5 text-xs font-semibold tabular-nums text-zinc-900"
            title={`Rated ${site.rating.toFixed(1)} out of 5`}
          >
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>{site.rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Rich Description */}
        <p className="line-clamp-2 text-[13px] leading-relaxed text-zinc-600">
          {site.description}
        </p>

        {/* Bottom Metadata Chips */}
        <div className="mt-0.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSelectCategory(site.category)}
              className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-medium text-zinc-700 transition-colors hover:bg-zinc-200 hover:text-zinc-950 focus-ring"
            >
              {categoryMeta?.shortLabel ?? site.category}
            </button>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${PRICING_STYLES[site.pricing]}`}
            >
              {site.pricing}
            </span>
            <span className="rounded-full bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-600 ring-1 ring-inset ring-zinc-200/80">
              {site.level}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-400">
            <Users className="h-3 w-3" />
            {formatLearners(site.learners)}
          </span>
        </div>
      </div>
    </article>
  );
}
