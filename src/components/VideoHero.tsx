'use client';

import { useRef, useEffect, useState } from 'react';

interface VideoHeroProps {
  video: {
    desktop: string;
    mobile: string;
    poster: string;
  };
  title: string;
  subtitle: string;
  eyebrow: string;
  cta: { label: string; href: string };
  height?: string;
}

export function VideoHero({
  video,
  title,
  subtitle,
  eyebrow,
  cta,
  height = '100svh'
}: VideoHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    vid.play().catch(() => {
      // Autoplay blocked - user must interact
      vid.controls = true;
    });
  }, []);

  return (
    <section className="relative" style={{ height }}>
      {/* Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster={prefersReducedMotion ? video.poster : undefined}
        aria-hidden="true"
      >
        <source src={video.desktop} type="video/webm" media="(min-width: 768px)" />
        <source src={video.mobile} type="video/webm" media="(max-width: 767px)" />
        <source src={video.desktop} type="video/mp4" media="(min-width: 768px)" />
        <source src={video.mobile} type="video/mp4" media="(max-width: 767px)" />
      </video>

      {/* Reduced motion: show poster */}
      {prefersReducedMotion && (
        <img
          src={video.poster}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden="true"
        />
      )}

      {/* Gradient overlay for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--dark)] via-transparent to-transparent" />

      {/* Pinned content */}
      <div className="h-[100svh] sticky top-0 flex flex-col items-center justify-center text-center px-6">
        <p className="tracking-wide-mono text-[var(--accent)] mb-3">
          {eyebrow}
        </p>
        <h1 className="text-[clamp(3rem,7vw,7rem)] font-light tracking-tight-display leading-[1.05] text-[var(--light)] mb-6">
          {title}
        </h1>
        <p className="text-[var(--accentMuted)] text-base md:text-lg max-w-xl mb-10">
          {subtitle}
        </p>
        <a
          href={cta.href}
          className="btn-pill btn-pill-primary"
        >
          {cta.label}
        </a>
      </div>
    </section>
  );
}