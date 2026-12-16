import { useState } from 'react';
import { Layers, Maximize2 } from 'lucide-react';

interface ProjectPreviewVisualProps {
  src?: string;
  alt: string;
  title: string;
  onExpand?: () => void;
  aspectClassName?: string;
}

export function ProjectPreviewVisual({
  src,
  alt,
  title,
  onExpand,
  aspectClassName = 'aspect-[16/10]',
}: ProjectPreviewVisualProps) {
  const [hasError, setHasError] = useState(false);

  const showFallback = !src || hasError;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-950/90 ${aspectClassName}`}
    >
      {showFallback ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-indigo-950/70 via-zinc-900 to-violet-950/60 p-6 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="text-xs font-medium text-zinc-400">{title}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      )}

      {/* Subtle bottom vignette for crisp framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/55 via-transparent to-transparent"
      />

      {onExpand && (
        <button
          type="button"
          onClick={onExpand}
          aria-label={`عرض تفاصيل ومعاينة ${title}`}
          className="absolute bottom-3 left-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-zinc-950/80 px-3 text-xs font-medium text-zinc-200 backdrop-blur-md transition-all duration-200 hover:border-indigo-400/50 hover:bg-zinc-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-[0.98]"
        >
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>التفاصيل</span>
        </button>
      )}
    </div>
  );
}
