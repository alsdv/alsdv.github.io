import { Github, Mail } from 'lucide-react';
import { DEVELOPER_PROFILE, SocialLink } from '../data/profile';

function renderSocialIcon(id: SocialLink['id']) {
  switch (id) {
    case 'github':
      return <Github className="h-[18px] w-[18px]" aria-hidden="true" />;
    case 'email':
      return <Mail className="h-[18px] w-[18px]" aria-hidden="true" />;
  }
}

export function Header() {
  return (
    <header className="mb-10 flex flex-col gap-6 border-b border-white/[0.08] pb-8 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {DEVELOPER_PROFILE.name}
          </h1>

          {/* Green pulsing availability badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 whitespace-nowrap shrink-0">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {DEVELOPER_PROFILE.availabilityText}
          </span>
        </div>

        <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          {DEVELOPER_PROFILE.bio}
        </p>
      </div>

      {/* Contact Links (GitHub & Email) with 44px minimum touch targets */}
      <nav aria-label="وسائل التواصل" className="flex items-center gap-2 shrink-0">
        {DEVELOPER_PROFILE.socialLinks.map((link) => (
          <a
            key={link.id}
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noopener noreferrer' : undefined}
            aria-label={link.label}
            title={link.label}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-2xl border border-white/[0.08] bg-zinc-900/70 text-zinc-300 backdrop-blur-md transition-all duration-200 hover:border-indigo-400/40 hover:bg-zinc-800/90 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-[0.98]"
          >
            {renderSocialIcon(link.id)}
          </a>
        ))}
      </nav>
    </header>
  );
}
