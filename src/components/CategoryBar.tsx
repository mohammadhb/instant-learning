import { CATEGORIES } from '../data/sites';
import type { CategoryId } from '../types/learning';

interface CategoryBarProps {
  selectedCategory: CategoryId | 'all';
  counts: Record<CategoryId | 'all', number>;
  onSelectCategory: (category: CategoryId | 'all') => void;
}

export function CategoryBar({
  selectedCategory,
  counts,
  onSelectCategory,
}: CategoryBarProps) {
  return (
    <nav
      aria-label="Learning categories"
      className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:px-0"
    >
      <button
        type="button"
        onClick={() => onSelectCategory('all')}
        aria-pressed={selectedCategory === 'all'}
        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all focus-ring ${
          selectedCategory === 'all'
            ? 'bg-zinc-950 text-white shadow-xs'
            : 'border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950'
        }`}
      >
        <span>All Categories</span>
        <span
          className={`text-[11px] tabular-nums ${
            selectedCategory === 'all' ? 'text-zinc-300' : 'text-zinc-400'
          }`}
        >
          {counts.all}
        </span>
      </button>

      {CATEGORIES.map((category) => {
        const isActive = selectedCategory === category.id;
        const count = counts[category.id] ?? 0;

        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onSelectCategory(category.id)}
            aria-pressed={isActive}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all focus-ring ${
              isActive
                ? 'bg-zinc-950 text-white shadow-xs'
                : 'border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950'
            }`}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: isActive ? '#FFFFFF' : category.accent }}
              aria-hidden="true"
            />
            <span>{category.label}</span>
            <span
              className={`text-[11px] tabular-nums ${
                isActive ? 'text-zinc-300' : 'text-zinc-400'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
