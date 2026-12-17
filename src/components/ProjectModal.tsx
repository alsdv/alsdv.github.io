import { useEffect } from 'react';
import { ArrowUpLeft, CheckCircle2, Github, X } from 'lucide-react';
import { Project } from '../data/projects';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="إغلاق النافذة"
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
      />

      {/* Modal Container */}
      <div className="animate-fade-up relative z-10 max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#27272A] bg-[#121216]/95 p-6 shadow-[0_24px_80px_-16px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="space-y-2">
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
            <h2
              id="modal-project-title"
              className="font-tech text-xl font-bold text-white sm:text-2xl"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-2xl border border-[#27272A] bg-zinc-900/90 text-zinc-300 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-violet-500/40 hover:bg-zinc-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 active:scale-[0.98] shrink-0"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {project.previewImage && (
          <div className="mb-6">
            <ProjectPreviewVisual
              src={project.previewImage}
              alt={`معاينة ${project.title}`}
              title={project.title}
              aspectClassName="aspect-video"
            />
          </div>
        )}

        <p className="mb-6 text-sm leading-relaxed text-zinc-300 sm:text-base">
          {project.description}
        </p>

        {project.highlights && project.highlights.length > 0 && (
          <div className="mb-6 space-y-3 rounded-2xl border border-[#27272A] bg-zinc-900/55 p-4 sm:p-6">
            <h3 className="text-xs font-semibold text-zinc-300">
              أبرز التفاصيل الهندسية
            </h3>
            <ul className="space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-violet-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div
          dir="ltr"
          className="mb-6 flex flex-wrap items-center justify-end gap-2"
        >
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="font-tech rounded-full border border-[#27272A] bg-zinc-900/85 px-3 py-1 text-xs font-medium text-zinc-300 whitespace-nowrap"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
          {project.liveUrl && project.liveUrl !== '#' ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-[#7C3AED] via-[#6366F1] to-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),0_10px_28px_-6px_rgba(124,58,237,0.55)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 active:scale-[0.98] whitespace-nowrap"
            >
              <span>معاينة حية</span>
              <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-2xl border border-[#27272A] bg-zinc-900/50 px-5 py-2.5 text-xs font-medium text-zinc-400 whitespace-nowrap">
              رابط المعاينة المباشرة قريباً
            </span>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-tech inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-2xl border border-[#27272A] bg-zinc-900/80 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-zinc-600 hover:bg-zinc-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 active:scale-[0.98] whitespace-nowrap"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </div>
  );
}
