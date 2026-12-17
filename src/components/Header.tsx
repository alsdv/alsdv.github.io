import { Github, Mail } from 'lucide-react';
import { DEVELOPER_PROFILE, SocialLink } from '../data/profile';
import { WireframeOrb } from './WireframeOrb';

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
    <header className="animate-fade-up mb-12 border-b border-white/[0.08] pb-10">
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
        {/* Arabic Intro & Primary Contact Controls */}
        <div className="space-y-4 md:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {DEVELOPER_PROFILE.name}
            </h1>

            {/* Green pulsing availability badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 whitespace-nowrap shrink-0 backdrop-blur-md">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {DEVELOPER_PROFILE.availabilityText}
            </span>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-zinc-300/90 sm:text-lg">
            {DEVELOPER_PROFILE.bio}
          </p>

          {/* Contact Links (GitHub & Email) with 44px minimum touch targets */}
          <nav
            aria-label="وسائل التواصل"
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            {DEVELOPER_PROFILE.socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                aria-label={link.label}
                title={link.label}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl border border-[#27272A] bg-[rgba(24,24,27,0.65)] px-4 text-sm font-medium text-zinc-200 backdrop-blur-xl transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-violet-500/50 hover:bg-zinc-800/80 hover:text-white hover:shadow-[0_0_24px_-6px_rgba(124,58,237,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 active:scale-[0.98]"
              >
                {renderSocialIcon(link.id)}
                <span className={link.id === 'github' ? 'font-tech' : ''}>
                  {link.label}
                </span>
              </a>
            ))}
          </nav>
        </div>

        {/* Interactive 3D Wireframe Orb Showcase on Opposite Side */}
        <div className="flex items-center justify-center md:col-span-5 md:justify-end">
          <WireframeOrb />
        </div>
      </div>
    </header>
  );
}
