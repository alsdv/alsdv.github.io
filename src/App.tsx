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
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${DEVELOPER_PROFILE.email}`;
    }
  };

  return (
    <div
      dir="rtl"
      className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#09090B] text-zinc-100"
    >
      {/* Subtle Top Radial Glow inspired by Linear & Apple */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[520px]"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% -10%, rgba(99, 102, 241, 0.18), rgba(139, 92, 246, 0.06) 45%, transparent 78%)',
        }}
      />

      {/* Main Centered Container */}
      <main className="relative z-10 mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <Header />

        <section aria-label="معرض المشاريع">
          <CategoryFilter
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />

          {visibleProjects.length > 0 ? (
            <div
              key={activeCategory}
              className="grid grid-cols-1 gap-5 md:grid-cols-2 sm:gap-6"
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
            <div className="rounded-3xl border border-white/[0.08] bg-[rgba(24,24,27,0.7)] p-12 text-center backdrop-blur-md">
              <p className="text-sm text-zinc-400">
                لا توجد مشاريع مضافة ضمن هذا التصنيف حالياً.
              </p>
            </div>
          )}
        </section>

        {/* Quiet Minimalist Footer */}
        <footer className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-zinc-500 sm:mt-16 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {DEVELOPER_PROFILE.name}. جميع الحقوق محفوظة.
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${DEVELOPER_PROFILE.email}`}
              className="font-tech inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-white/[0.08] bg-zinc-900/60 px-3.5 text-xs text-zinc-300 transition-all hover:border-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-[0.98]"
            >
              <Mail className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
              <span dir="ltr">{DEVELOPER_PROFILE.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="نسخ البريد الإلكتروني"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border border-white/[0.08] bg-zinc-900/60 px-3.5 text-xs font-medium text-zinc-300 transition-all hover:border-indigo-400/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-[0.98] whitespace-nowrap"
            >
              {emailCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">تم النسخ</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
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
