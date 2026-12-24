'use client';

import { useRef, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface HeroProps {
  backgroundImage: string;
  title: string;
  subtitle: string;
  eyebrow: string;
  cta: { label: string; href: string };
  height?: string;
}

export function ImageHero({
  backgroundImage,
  title,
  subtitle,
  eyebrow,
  cta,
  height = '100svh'
}: HeroProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative overflow-hidden" style={{ height }}>
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          transform: `translate3d(0, ${scrollY * 0.4}px, 0)`,
          willChange: 'transform'
        }}
      >
        <img
          src={backgroundImage}
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
        {/* Subtle Dark Overlay */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Gradient overlay for text legibility and transition to content */}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--dark)] via-transparent to-black/20" />

      {/* Pinned content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6 z-10">
        <div
          className="max-w-4xl animate-fade-in"
          style={{
            transform: `translate3d(0, ${scrollY * -0.1}px, 0)`,
            opacity: Math.max(0, 1 - scrollY / 600)
          }}
        >
          <p className="tracking-wide-mono text-[var(--accent-subtle)] mb-4 drop-shadow-md font-semibold">
            {eyebrow}
          </p>
          <h1 className="text-[clamp(3.5rem,8vw,8rem)] font-bold tracking-tight-display leading-[1] text-white mb-8 drop-shadow-lg whitespace-pre-line">
            {title}
          </h1>
          <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-10 drop-shadow-md font-medium leading-relaxed">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={cta.href}
              className="btn-pill btn-pill-primary shadow-2xl scale-110"
            >
              {cta.label}
            </a>
            <a
              href="/browse"
              className="btn-pill btn-pill-outline bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
            >
              Browse Profiles
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center gap-2">
        <span className="text-white/50 text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </div>
    </section>
  );
}