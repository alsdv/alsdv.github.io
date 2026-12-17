import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(124, 58, 237, 0.16)',
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative overflow-hidden rounded-3xl border border-[#27272A] bg-[rgba(24,24,27,0.65)] backdrop-blur-xl transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-violet-500/45 hover:shadow-[0_0_38px_-10px_rgba(124,58,237,0.35)] ${className}`}
    >
      {/* Crisp subtle top specular highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent transition-opacity duration-200 group-hover:via-violet-400/40"
      />

      {/* Interactive cursor spotlight glow (violet + subtle cyan) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(540px circle at ${position.x}px ${position.y}px, ${spotlightColor}, rgba(6, 182, 212, 0.05) 32%, transparent 52%)`,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </article>
  );
}
