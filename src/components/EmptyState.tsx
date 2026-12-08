import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  savedOnly: boolean;
  onReset: () => void;
}

export function EmptyState({ savedOnly, onReset }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/70 px-6 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-zinc-400 shadow-xs ring-1 ring-zinc-200">
        <SearchX className="h-5 w-5" />
      </div>
      <h2 className="mt-4 text-base font-semibold text-zinc-950">
        {savedOnly ? 'No saved learning sites yet' : 'No matching learning sites'}
      </h2>
      <p className="mt-1.5 max-w-sm text-sm text-zinc-500">
        {savedOnly
          ? 'Bookmark any site card to build your personal learning collection.'
          : 'Try broadening your search terms or clearing one of the active category, pricing, or level filters.'}
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-5 inline-flex h-9 items-center rounded-full bg-zinc-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 focus-ring"
      >
        Reset all filters
      </button>
    </div>
  );
}
