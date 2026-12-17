import { useState } from 'react';
import { Layers, Maximize2 } from 'lucide-react';

interface ProjectPreviewVisualProps {
  src?: string;
  alt: string;
  title: string;
  onExpand?: () => void;
  aspectClassName?: string;
  variant?: 'framed' | 'flush';
}

export function ProjectPreviewVisual({
  src,
  alt,
  title,
  onExpand,
  aspectClassName = 'aspect-[16/10]',
  variant = 'framed',
}: ProjectPreviewVisualProps) {
  const [hasError, setHasError] = useState(false);

  const showFallback = !src || hasError;
  const isFlush = variant === 'flush';

  return (
    <div
      className={`relative w-full overflow-hidden bg-zinc-950/90 ${
        isFlush ? 'rounded-none' : 'rounded-2xl border border-[#27272A]'
      } ${aspectClassName}`}
    >
      {showFallback ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-violet-950/70 via-zinc-900 to-cyan-950/50 p-6 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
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
          className="h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
      )}

      {/* Smooth bottom gradient fade into card surface */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isFlush
            ? 'bg-gradient-to-t from-[#18181B] via-[#18181B]/45 to-transparent'
            : 'bg-gradient-to-t from-[#09090B]/70 via-[#09090B]/15 to-transparent'
        }`}
      />

      {onExpand && (
        <button
          type="button"
          onClick={onExpand}
          aria-label={`عرض تفاصيل ومعاينة ${title}`}
          className="absolute bottom-3 left-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-zinc-950/75 px-3 text-xs font-medium text-zinc-200 backdrop-blur-md transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-violet-400/50 hover:bg-zinc-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 active:scale-[0.98]"
        >
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>التفاصيل</span>
        </button>
      )}
    </div>
  );
}
