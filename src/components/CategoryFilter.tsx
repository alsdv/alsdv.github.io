import { FilterCategory, FILTER_CATEGORIES, PROJECTS } from '../data/projects';

interface CategoryFilterProps {
  activeCategory: FilterCategory;
  onSelectCategory: (category: FilterCategory) => void;
}

export function CategoryFilter({
  activeCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  const getCount = (category: FilterCategory) => {
    if (category === 'الكل') return PROJECTS.length;
    return PROJECTS.filter((project) => project.category === category).length;
  };

  return (
    <div
      role="tablist"
      aria-label="تصفية المشاريع حسب التصنيف"
      className="mb-8 flex flex-wrap items-center gap-2"
    >
      {FILTER_CATEGORIES.map((category) => {
        const isActive = activeCategory === category;
        const count = getCount(category);

        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(category)}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-[0.98] ${
              isActive
                ? 'bg-gradient-to-l from-[#6366F1] to-[#8B5CF6] text-white shadow-[0_0_24px_-4px_rgba(99,102,241,0.55)]'
                : 'border border-white/[0.08] bg-zinc-900/60 text-zinc-400 hover:border-white/[0.16] hover:bg-zinc-800/80 hover:text-zinc-100'
            }`}
          >
            <span>{category}</span>
            <span
              className={`tabular-nums text-xs ${
                isActive ? 'text-indigo-100/90' : 'text-zinc-500'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
