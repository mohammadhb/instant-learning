import { useEffect, useRef, useState } from 'react';

interface BlurImageProps {
  src: string;
  alt: string;
  className?: string;
  onClick?: () => void;
}

export function BlurImage({ src, alt, className = '', onClick }: BlurImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-zinc-200/80 dark:bg-zinc-800/80">
      {/* Soft blurred shimmer placeholder while image loads */}
      {!loaded && (
        <div
          aria-hidden="true"
          data-testid="image-blur-placeholder"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-zinc-200 via-zinc-100 to-zinc-200 dark:from-zinc-800 dark:via-zinc-700/70 dark:to-zinc-800"
        />
      )}

      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        onClick={onClick}
        className={`h-full w-full object-cover transition-[filter,transform,opacity] duration-500 ease-out will-change-[filter,transform,opacity] ${
          loaded ? 'scale-100 blur-0 opacity-100' : 'scale-105 blur-md opacity-40'
        } ${className}`}
      />
    </div>
  );
}
