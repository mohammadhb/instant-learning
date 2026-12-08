export function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-200/80 bg-zinc-50/60 dark:border-zinc-800/80 dark:bg-zinc-900/40">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-4 py-8 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:px-6 lg:px-9">
        <p className="font-medium text-zinc-700 dark:text-zinc-300">
          Instant Learning — Curated directory of interactive websites for learning.
        </p>
        <p>Swipe or use arrow keys on any card to explore previews · Press / to search</p>
      </div>
    </footer>
  );
}
