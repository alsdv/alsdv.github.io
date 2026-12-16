import { ArrowUpLeft, Atom, Award, Gamepad2, Github, Globe } from 'lucide-react';
import { Project, ProjectCategory } from '../data/projects';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';
import { SpotlightCard } from './SpotlightCard';

interface BentoCardProps {
  project: Project;
  onInspect: (project: Project) => void;
  index: number;
  spanFull?: boolean;
}

function CategoryIcon({ category }: { category: ProjectCategory }) {
  switch (category) {
    case 'ألعاب وتجارب 3D':
      return <Gamepad2 className="h-4 w-4" aria-hidden="true" />;
    case 'تطبيقات ويب':
      return <Globe className="h-4 w-4" aria-hidden="true" />;
    case 'أدوات ومحاكاة':
      return <Atom className="h-4 w-4" aria-hidden="true" />;
  }
}

export function BentoCard({
  project,
  onInspect,
  index,
  spanFull = false,
}: BentoCardProps) {
  const isHero = project.rank === 1 && project.featured;
  const isMedium = !isHero && (project.rank === 2 || project.rank === 3);
  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl !== '#');

  const animationStyle = {
    animationDelay: `${Math.min(index * 45, 220)}ms`,
  };

  if (isHero) {
    return (
      <div className="md:col-span-2 animate-card-enter" style={animationStyle}>
        <SpotlightCard className="p-6 sm:p-8">
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Copy & Actions Column */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="space-y-4">
                {/* Featured Badge & Quiet Metadata */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-gradient-to-l from-indigo-500/20 to-violet-500/20 px-3 py-1 text-xs font-semibold text-indigo-200 whitespace-nowrap shrink-0">
                    <Award className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
                    الأكثر تميزاً
                  </span>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span>{project.category}</span>
                    {project.year && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </>
                    )}
                  </div>
                </div>

                <h2
                  dir="auto"
                  className="text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl [text-wrap:balance]"
                >
                  {project.title}
                </h2>

                <p className="line-clamp-2 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {project.description}
                </p>

                {/* LTR Tech Stack Pills */}
                <div
                  dir="ltr"
                  className="flex flex-wrap items-center justify-end gap-2 pt-1"
                >
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-tech rounded-full border border-white/[0.08] bg-zinc-900/90 px-3 py-1 text-xs font-medium text-zinc-300 whitespace-nowrap shrink-0"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {hasLiveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-[#6366F1] to-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_28px_-6px_rgba(99,102,241,0.6)] transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 active:scale-[0.98] whitespace-nowrap shrink-0"
                  >
                    <span>معاينة حية</span>
                    <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onInspect(project)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-[#6366F1] to-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_28px_-6px_rgba(99,102,241,0.6)] transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 active:scale-[0.98] whitespace-nowrap shrink-0"
                  >
                    <span>استعراض التفاصيل</span>
                    <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-tech inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl border border-white/[0.1] bg-zinc-900/80 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-white/25 hover:bg-zinc-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Sleek Visual Preview Column */}
            <div className="flex items-center lg:col-span-6">
              <ProjectPreviewVisual
                src={project.previewImage}
                alt={`معاينة واجهة ${project.title}`}
                title={project.title}
                onExpand={() => onInspect(project)}
                aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto lg:min-h-[260px]"
              />
            </div>
          </div>
        </SpotlightCard>
      </div>
    );
  }

  if (isMedium && spanFull) {
    return (
      <div className="md:col-span-2 animate-card-enter" style={animationStyle}>
        <SpotlightCard className="overflow-hidden">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Gradient Visual Header */}
            <div className="flex items-center border-b border-white/[0.06] bg-gradient-to-b from-indigo-500/[0.12] via-violet-500/[0.05] to-transparent p-5 sm:p-6 lg:col-span-5 lg:border-b-0 lg:border-l">
              <ProjectPreviewVisual
                src={project.previewImage}
                alt={`معاينة واجهة ${project.title}`}
                title={project.title}
                onExpand={() => onInspect(project)}
                aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto lg:min-h-[220px]"
              />
            </div>

            {/* Content Body */}
            <div className="flex flex-col justify-between gap-5 p-6 sm:p-7 lg:col-span-7">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                  <div className="flex items-center gap-2">
                    <CategoryIcon category={project.category} />
                    <span>{project.category}</span>
                    {project.year && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </>
                    )}
                  </div>
                  <span className="font-mono-tech tabular-nums text-zinc-500">
                    #{String(project.rank).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="text-lg font-bold leading-snug text-white sm:text-xl [text-wrap:balance]">
                  {project.title}
                </h3>

                <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {project.description}
                </p>

                {/* LTR Tech Stack */}
                <div
                  dir="ltr"
                  className="flex flex-wrap items-center justify-end gap-1.5 pt-1"
                >
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-tech rounded-full border border-white/[0.08] bg-zinc-900/80 px-2.5 py-0.5 text-xs font-medium text-zinc-300 whitespace-nowrap shrink-0"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {hasLiveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-l from-[#6366F1] to-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 active:scale-[0.98] whitespace-nowrap"
                  >
                    <span>معاينة حية</span>
                    <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onInspect(project)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-l from-[#6366F1] to-[#8B5CF6] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 active:scale-[0.98] whitespace-nowrap"
                  >
                    <span>معاينة حية</span>
                    <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`مستودع GitHub لمشروع ${project.title}`}
                  className="font-tech inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl border border-white/[0.1] bg-zinc-900/80 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-white/25 hover:bg-zinc-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-[0.98] whitespace-nowrap"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    );
  }

  if (isMedium) {
    return (
      <div className="md:col-span-1 animate-card-enter" style={animationStyle}>
        <SpotlightCard className="flex h-full flex-col overflow-hidden">
          {/* Gradient Header with Framed Preview */}
          <div className="border-b border-white/[0.06] bg-gradient-to-b from-indigo-500/[0.12] via-violet-500/[0.05] to-transparent p-5 pb-4 sm:p-6 sm:pb-5">
            <ProjectPreviewVisual
              src={project.previewImage}
              alt={`معاينة واجهة ${project.title}`}
              title={project.title}
              onExpand={() => onInspect(project)}
              aspectClassName="aspect-[16/10]"
            />
          </div>

          {/* Content Body */}
          <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <CategoryIcon category={project.category} />
                  <span>{project.category}</span>
                  {project.year && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                    </>
                  )}
                </div>
                <span className="font-mono-tech tabular-nums text-zinc-500">
                  #{String(project.rank).padStart(2, '0')}
                </span>
              </div>

              <h3 className="text-lg font-bold leading-snug text-white [text-wrap:balance]">
                {project.title}
              </h3>

              <p className="text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>

              {/* LTR Tech Stack */}
              <div
                dir="ltr"
                className="flex flex-wrap items-center justify-end gap-1.5 pt-1"
              >
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-tech rounded-full border border-white/[0.08] bg-zinc-900/80 px-2.5 py-0.5 text-xs font-medium text-zinc-300 whitespace-nowrap shrink-0"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {hasLiveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-l from-[#6366F1] to-[#8B5CF6] px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 active:scale-[0.98] whitespace-nowrap"
                >
                  <span>معاينة حية</span>
                  <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onInspect(project)}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-l from-[#6366F1] to-[#8B5CF6] px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 active:scale-[0.98] whitespace-nowrap"
                >
                  <span>معاينة حية</span>
                  <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                </button>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`مستودع GitHub لمشروع ${project.title}`}
                className="font-tech inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl border border-white/[0.1] bg-zinc-900/80 px-4 py-2 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-white/25 hover:bg-zinc-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-[0.98] whitespace-nowrap"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </SpotlightCard>
      </div>
    );
  }

  /* Compact Cards (Rank 4+) */
  return (
    <div
      className={`${spanFull ? 'md:col-span-2' : 'md:col-span-1'} animate-card-enter`}
      style={animationStyle}
    >
      <SpotlightCard className="flex h-full flex-col justify-between gap-5 p-5 sm:p-6">
        <div className="space-y-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300 shrink-0">
                <CategoryIcon category={project.category} />
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span>{project.category}</span>
                {project.year && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onInspect(project)}
              className="inline-flex min-h-[44px] items-center rounded-xl px-2.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              التفاصيل
            </button>
          </div>

          <h3 className="text-base font-bold leading-snug text-white sm:text-lg [text-wrap:balance]">
            {project.title}
          </h3>

          <p className="text-sm leading-relaxed text-zinc-400">
            {project.description}
          </p>

          {/* LTR Tech Stack */}
          <div
            dir="ltr"
            className="flex flex-wrap items-center justify-end gap-1.5 pt-0.5"
          >
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="font-tech rounded-full border border-white/[0.08] bg-zinc-900/80 px-2.5 py-0.5 text-xs font-medium text-zinc-300 whitespace-nowrap shrink-0"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2.5 border-t border-white/[0.06] pt-4">
          {hasLiveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-2xl border border-indigo-400/25 bg-indigo-500/15 px-4 py-2 text-sm font-medium text-indigo-200 transition-all duration-200 hover:border-indigo-400/50 hover:bg-indigo-500/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-[0.98] whitespace-nowrap"
            >
              <span>معاينة حية</span>
              <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-2xl border border-indigo-400/25 bg-indigo-500/15 px-4 py-2 text-sm font-medium text-indigo-200 transition-all duration-200 hover:border-indigo-400/50 hover:bg-indigo-500/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-[0.98] whitespace-nowrap"
            >
              <span>معاينة حية</span>
              <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`مستودع GitHub لمشروع ${project.title}`}
            className="font-tech inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl border border-white/[0.08] bg-zinc-900/80 px-4 py-2 text-sm font-medium text-zinc-300 transition-all duration-200 hover:border-white/20 hover:bg-zinc-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-[0.98] whitespace-nowrap"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </SpotlightCard>
    </div>
  );
}
