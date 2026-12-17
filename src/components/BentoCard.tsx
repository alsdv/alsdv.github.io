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
      return <Gamepad2 className="h-4 w-4 text-violet-300" aria-hidden="true" />;
    case 'تطبيقات ويب':
      return <Globe className="h-4 w-4 text-cyan-300" aria-hidden="true" />;
    case 'أدوات ومحاكاة':
      return <Atom className="h-4 w-4 text-violet-300" aria-hidden="true" />;
  }
}

const PRIMARY_CTA_CLASSES =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-[#7C3AED] via-[#6366F1] to-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),0_10px_28px_-6px_rgba(124,58,237,0.55)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:brightness-110 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.36),0_14px_34px_-4px_rgba(124,58,237,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 active:scale-[0.98] whitespace-nowrap shrink-0';

const SECONDARY_CTA_CLASSES =
  'font-tech inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl border border-[#27272A] bg-zinc-900/75 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-zinc-600 hover:bg-zinc-800/90 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 active:scale-[0.98] whitespace-nowrap shrink-0';

const TECH_TAG_CLASSES =
  'font-tech rounded-full border border-[#27272A] bg-zinc-900/85 px-3 py-1 text-xs font-medium text-zinc-300 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-violet-400/40 hover:bg-zinc-800 hover:text-white whitespace-nowrap shrink-0';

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
    animationDelay: `${Math.min(index * 75, 260)}ms`,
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
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-gradient-to-l from-violet-500/20 to-cyan-500/15 px-3 py-1 text-xs font-semibold text-violet-200 whitespace-nowrap shrink-0">
                    <Award className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                    الأكثر تميزاً
                  </span>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span>{project.category}</span>
                    {project.year && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tech tabular-nums">
                          {project.year}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <h2
                  dir="auto"
                  className="font-tech text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl [text-wrap:balance]"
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
                    <span key={tech} className={TECH_TAG_CLASSES}>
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
                    className={PRIMARY_CTA_CLASSES}
                  >
                    <span>معاينة حية</span>
                    <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onInspect(project)}
                    className={PRIMARY_CTA_CLASSES}
                  >
                    <span>استعراض التفاصيل</span>
                    <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={SECONDARY_CTA_CLASSES}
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
                aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto lg:min-h-[272px]"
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
            {/* Flush Edge Preview */}
            <div className="lg:col-span-5">
              <ProjectPreviewVisual
                src={project.previewImage}
                alt={`معاينة واجهة ${project.title}`}
                title={project.title}
                onExpand={() => onInspect(project)}
                variant="flush"
                aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto lg:min-h-[256px]"
              />
            </div>

            {/* Content Body */}
            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                  <div className="flex items-center gap-2">
                    <CategoryIcon category={project.category} />
                    <span>{project.category}</span>
                    {project.year && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tech tabular-nums">
                          {project.year}
                        </span>
                      </>
                    )}
                  </div>
                  <span className="font-mono-tech tabular-nums text-zinc-500">
                    #{String(project.rank).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="font-tech text-xl font-bold leading-snug text-white sm:text-2xl [text-wrap:balance]">
                  {project.title}
                </h3>

                <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {project.description}
                </p>

                {/* LTR Tech Stack */}
                <div
                  dir="ltr"
                  className="flex flex-wrap items-center justify-end gap-2 pt-1"
                >
                  {project.techStack.map((tech) => (
                    <span key={tech} className={TECH_TAG_CLASSES}>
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
                    className={PRIMARY_CTA_CLASSES}
                  >
                    <span>معاينة حية</span>
                    <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onInspect(project)}
                    className={PRIMARY_CTA_CLASSES}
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
                  className={SECONDARY_CTA_CLASSES}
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
          {/* Flush Top-Edge Thumbnail with Bottom Gradient Fade */}
          <ProjectPreviewVisual
            src={project.previewImage}
            alt={`معاينة واجهة ${project.title}`}
            title={project.title}
            onExpand={() => onInspect(project)}
            variant="flush"
            aspectClassName="aspect-[16/10]"
          />

          {/* Content Body */}
          <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <CategoryIcon category={project.category} />
                  <span>{project.category}</span>
                  {project.year && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tech tabular-nums">
                        {project.year}
                      </span>
                    </>
                  )}
                </div>
                <span className="font-mono-tech tabular-nums text-zinc-500">
                  #{String(project.rank).padStart(2, '0')}
                </span>
              </div>

              <h3 className="font-tech text-lg font-bold leading-snug text-white sm:text-xl [text-wrap:balance]">
                {project.title}
              </h3>

              <p className="text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>

              {/* LTR Tech Stack */}
              <div
                dir="ltr"
                className="flex flex-wrap items-center justify-end gap-2 pt-1"
              >
                {project.techStack.map((tech) => (
                  <span key={tech} className={TECH_TAG_CLASSES}>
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
                  className={`${PRIMARY_CTA_CLASSES} flex-1`}
                >
                  <span>معاينة حية</span>
                  <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onInspect(project)}
                  className={`${PRIMARY_CTA_CLASSES} flex-1`}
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
                className={SECONDARY_CTA_CLASSES}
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
      <SpotlightCard className="flex h-full flex-col justify-between gap-6 p-6 sm:p-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300 shrink-0">
                <CategoryIcon category={project.category} />
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span>{project.category}</span>
                {project.year && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tech tabular-nums">
                      {project.year}
                    </span>
                  </>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onInspect(project)}
              className="inline-flex min-h-[44px] items-center rounded-xl px-2.5 text-xs font-medium text-zinc-400 transition-colors duration-200 hover:bg-white/[0.05] hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              التفاصيل
            </button>
          </div>

          <h3 className="font-tech text-base font-bold leading-snug text-white sm:text-lg [text-wrap:balance]">
            {project.title}
          </h3>

          <p className="text-sm leading-relaxed text-zinc-400">
            {project.description}
          </p>

          {/* LTR Tech Stack */}
          <div
            dir="ltr"
            className="flex flex-wrap items-center justify-end gap-2 pt-0.5"
          >
            {project.techStack.map((tech) => (
              <span key={tech} className={TECH_TAG_CLASSES}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 border-t border-white/[0.06] pt-4">
          {hasLiveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${PRIMARY_CTA_CLASSES} flex-1`}
            >
              <span>معاينة حية</span>
              <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onInspect(project)}
              className={`${PRIMARY_CTA_CLASSES} flex-1`}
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
            className={SECONDARY_CTA_CLASSES}
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </SpotlightCard>
    </div>
  );
}
