import { useEffect, useState } from 'react';

interface SplashScreenProps {
  durationMs?: number;
}

export function SplashScreen({ durationMs = 750 }: SplashScreenProps) {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'gone'>('visible');

  useEffect(() => {
    // Hand off seamlessly from pre-hydration #initial-splash (if present in index.html)
    const preSplash = document.getElementById('initial-splash');
    if (preSplash) {
      preSplash.remove();
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const hold = prefersReduced ? 150 : durationMs;
    const fadeTimer = window.setTimeout(() => setPhase('fading'), hold);
    const doneTimer = window.setTimeout(() => setPhase('gone'), hold + 320);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [durationMs]);

  if (phase === 'gone') return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Instant Learning"
      data-testid="splash-screen"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-white transition-all duration-300 ease-out dark:bg-zinc-950 ${
        phase === 'fading' ? 'pointer-events-none scale-[1.02] opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        {/* Animated Compass Logo */}
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-950 text-white shadow-lg dark:bg-zinc-100 dark:text-zinc-950">
          <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" aria-hidden="true">
            <circle
              cx="24"
              cy="24"
              r="18"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              className="animate-splash-ring"
            />
            <polygon
              points="31.5,16.5 26.8,26.8 16.5,31.5 21.2,21.2"
              fill="currentColor"
              className="animate-splash-needle"
            />
          </svg>
        </div>

        <div className="text-center">
          <p className="text-base font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            Instant Learning
          </p>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            Curated interactive learning sites
          </p>
        </div>

        {/* Thin loading bar */}
        <div className="mt-1 h-1 w-28 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div className="h-full w-1/2 rounded-full bg-zinc-950 animate-splash-bar dark:bg-zinc-100" />
        </div>
      </div>
    </div>
  );
}
