import { useMemo, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { BentoCard } from './components/BentoCard';
import { CategoryFilter } from './components/CategoryFilter';
import { Header } from './components/Header';
import { ProjectModal } from './components/ProjectModal';
import { DEVELOPER_PROFILE } from './data/profile';
import { FilterCategory, Project, PROJECTS } from './data/projects';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('الكل');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const visibleProjects = useMemo(() => {
    const filtered =
      activeCategory === 'الكل'
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === activeCategory);

    return [...filtered].sort((a, b) => a.rank - b.rank);
  }, [activeCategory]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${DEVELOPER_PROFILE.email}`;
    }
  };

  return (
    <div
      dir="rtl"
      className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#09090B] text-zinc-100"
    >
      {/* Subtle CSS Dot-Matrix Layer */}
      <div
        aria-hidden="true"
        className="bg-dot-matrix pointer-events-none fixed inset-0 z-0"
      />

      {/* Ambient Dual-Tone Radial Glows (Deep Violet #7C3AED + Subtle Cyan #06B6D4) behind Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[580px]"
        style={{
          background:
            'radial-gradient(ellipse 60% 48% at 62% -8%, rgba(124, 58, 237, 0.22), transparent 72%), radial-gradient(ellipse 46% 40% at 24% 4%, rgba(6, 182, 212, 0.12), transparent 70%)',
        }}
      />

      {/* Main Centered Container (Strict 8px-grid spacing) */}
      <main className="relative z-10 mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Header />

        <section aria-label="معرض المشاريع">
          <CategoryFilter
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />

          {visibleProjects.length > 0 ? (
            <div
              key={activeCategory}
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {visibleProjects.map((project, index) => (
                <BentoCard
                  key={project.id}
                  project={project}
                  index={index}
                  spanFull={visibleProjects.length === 1}
                  onInspect={setSelectedProject}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-[#27272A] bg-[rgba(24,24,27,0.65)] p-12 text-center backdrop-blur-xl">
              <p className="text-sm text-zinc-400">
                لا توجد مشاريع مضافة ضمن هذا التصنيف حالياً.
              </p>
            </div>
          )}
        </section>

        {/* Sleek Glass Pill Footer Contact Bar */}
        <footer className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {DEVELOPER_PROFILE.name}. جميع الحقوق محفوظة.
          </p>

          <div className="inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-3xl border border-[#27272A] bg-[rgba(24,24,27,0.65)] p-1.5 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:rounded-full">
            <a
              href={`mailto:${DEVELOPER_PROFILE.email}`}
              className="font-tech inline-flex min-h-[44px] items-center gap-2 rounded-full px-3.5 text-xs text-zinc-300 transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-white/[0.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 active:scale-[0.98]"
            >
              <Mail className="h-3.5 w-3.5 text-violet-400 shrink-0" aria-hidden="true" />
              <span dir="ltr" className="truncate max-w-[210px] sm:max-w-none">
                {DEVELOPER_PROFILE.email}
              </span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="نسخ البريد الإلكتروني"
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-xs font-medium transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 active:scale-[0.98] whitespace-nowrap shrink-0 ${
                emailCopied
                  ? 'animate-pop-in border border-emerald-500/35 bg-emerald-500/15 text-emerald-300 shadow-[0_0_20px_-4px_rgba(16,185,129,0.45)]'
                  : 'border border-[#27272A] bg-zinc-900/90 text-zinc-200 hover:border-violet-500/45 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              {emailCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>تم النسخ!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                  <span>نسخ البريد</span>
                </>
              )}
            </button>
          </div>
        </footer>
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
