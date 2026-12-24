'use client';

import { useEffect, useRef, useState } from 'react';
import { drive, pinProgress, easeOutCubic, lerp } from '@/hooks/useScroll';

interface ScrollStageProps {
  children: React.ReactNode;
  height?: string;
  className?: string;
  style?: React.CSSProperties;
  onProgress?: (progress: number) => void;
}

export function ScrollStage({
  children,
  height = '440svh',
  className = '',
  style,
  onProgress
}: ScrollStageProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return drive(el, (p: number) => {
      // p = 0 to 1 progress through this stage
      if (onProgress) onProgress(p);

      // CSS custom property for CSS-driven animations
      el.style.setProperty('--scroll-progress', p.toFixed(3));
    });
  }, [onProgress]);

  return (
    <section className={`relative ${className}`} style={{ height, ...style }} ref={ref}>
      <div className="h-[100svh] sticky top-0">
        {children}
      </div>
    </section>
  );
}

// Parallax layers component
interface ParallaxLayerProps {
  children: React.ReactNode;
  speed?: number; // 0.5 = half speed, 1 = normal, 2 = double
  offset?: number;
  className?: string;
}

export function ParallaxLayer({
  children,
  speed = 0.5,
  offset = 0,
  className = ''
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    function handleScroll() {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Calculate how far into viewport this element is
      const progress = (viewportHeight - rect.top) / (viewportHeight + rect.height);
      const clampedProgress = Math.max(0, Math.min(1, progress));

      const y = (clampedProgress - 0.5) * speed * 100 + offset;
      el.style.transform = `translate3d(0, ${y}px, 0)`;
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed, offset]);

  return <div ref={ref} className={className}>{children}</div>;
}