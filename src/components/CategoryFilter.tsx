import { useLayoutEffect, useRef, useState } from 'react';
import { FilterCategory, FILTER_CATEGORIES, PROJECTS } from '../data/projects';

interface CategoryFilterProps {
  activeCategory: FilterCategory;
  onSelectCategory: (category: FilterCategory) => void;
}

interface IndicatorStyle {
  left: number;
  top: number;
  width: number;
  height: number;
  ready: boolean;
}

export function CategoryFilter({
  activeCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<IndicatorStyle>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    ready: false,
  });

  const getCount = (category: FilterCategory) => {
    if (category === 'الكل') return PROJECTS.length;
    return PROJECTS.filter((project) => project.category === category).length;
  };

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const activeButton = buttonRefs.current[activeCategory];
      const container = containerRef.current;
      if (!activeButton || !container) return;

      setIndicator({
        left: activeButton.offsetLeft,
        top: activeButton.offsetTop,
        width: activeButton.offsetWidth,
        height: activeButton.offsetHeight,
        ready: true,
      });
    };

    updateIndicator();

    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateIndicator);
      return () => window.removeEventListener('resize', updateIndicator);
    }

    const observer = new ResizeObserver(updateIndicator);
    observer.observe(container);
    return () => observer.disconnect();
  }, [activeCategory]);

  return (
    <div className="mb-8 flex">
      <div
        ref={containerRef}
        role="tablist"
        aria-label="تصفية المشاريع حسب التصنيف"
        className="relative inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-3xl border border-[#27272A] bg-[rgba(24,24,27,0.65)] p-1.5 backdrop-blur-xl sm:rounded-full"
      >
        {/* Smooth sliding active indicator */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-0 rounded-full bg-gradient-to-l from-[#7C3AED] via-[#6366F1] to-[#4F46E5] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),0_6px_22px_-4px_rgba(124,58,237,0.6)] transition-[transform,width,height,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            indicator.ready ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            width: `${indicator.width}px`,
            height: `${indicator.height}px`,
            transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
          }}
        />

        {FILTER_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          const count = getCount(category);

          return (
            <button
              key={category}
              ref={(el) => {
                buttonRefs.current[category] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(category)}
              className={`relative z-10 inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 active:scale-[0.98] ${
                isActive
                  ? 'text-white'
                  : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
              }`}
            >
              <span>{category}</span>
              <span
                className={`font-mono-tech tabular-nums text-xs transition-colors duration-200 ${
                  isActive ? 'text-violet-100/90' : 'text-zinc-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
