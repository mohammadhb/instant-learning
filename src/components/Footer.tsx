export function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-200/80 bg-zinc-50/60">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-4 py-8 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
        <p className="font-medium text-zinc-700">
          Instant Learning — Curated directory of interactive websites for learning.
        </p>
        <p>Swipe or use arrow keys on any card to explore previews · Press / to search</p>
      </div>
    </footer>
  );
}
