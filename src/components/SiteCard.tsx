import { ArrowUpRight, Bookmark, Star } from 'lucide-react';
import type { LearningSite } from '../types/learning';
import { ImageCarousel } from './ImageCarousel';

interface SiteCardProps {
  site: LearningSite;
  isBookmarked: boolean;
  onToggleBookmark: (siteId: string) => void;
  onOpenDetail: (site: LearningSite, slideIndex: number) => void;
}

export function SiteCard({
  site,
  isBookmarked,
  onToggleBookmark,
  onOpenDetail,
}: SiteCardProps) {
  return (
    <article className="group flex flex-col" data-testid={`site-card-${site.id}`}>
      {/* Neutral Showcase Frame */}
      <div className="rounded-2xl bg-[#F4F4F5] p-2.5 transition-colors duration-200 group-hover:bg-[#ECECEF] dark:bg-zinc-900 dark:ring-1 dark:ring-zinc-800/80 dark:group-hover:bg-zinc-800/80">
        <ImageCarousel
          siteName={site.name}
          slides={site.slides}
          onExpand={(slideIdx) => onOpenDetail(site, slideIdx)}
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
                  ? 'bg-zinc-950 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-950'
                  : 'bg-zinc-950/70 text-white opacity-90 hover:bg-zinc-950 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          }
        />
      </div>

      {/* Single-Row Visual Card Footer */}
      <div className="mt-2.5 flex items-center justify-between gap-2.5 px-0.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold tracking-tight ring-1 ring-black/5 dark:ring-white/10"
            style={{
              backgroundColor: site.brandBg,
              color: site.brandColor,
            }}
            aria-hidden="true"
          >
            {site.monogram}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onOpenDetail(site, 0)}
                className="truncate text-left text-[14px] font-semibold tracking-tight text-zinc-950 hover:underline dark:text-zinc-50 focus-ring rounded"
              >
                {site.name}
              </button>
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${site.name} website`}
                title={`Open ${site.domain}`}
                className="shrink-0 rounded text-zinc-400 opacity-0 transition-opacity hover:text-zinc-900 group-hover:opacity-100 focus-visible:opacity-100 dark:text-zinc-500 dark:hover:text-zinc-100 focus-ring"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">{site.tagline}</p>
          </div>
        </div>

        <div
          className="flex shrink-0 items-center gap-1 text-xs font-semibold tabular-nums text-zinc-900 dark:text-zinc-100"
          title={`Rated ${site.rating.toFixed(1)} out of 5`}
        >
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span>{site.rating.toFixed(1)}</span>
        </div>
      </div>
    </article>
  );
}
