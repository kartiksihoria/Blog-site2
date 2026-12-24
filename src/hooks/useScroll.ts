'use client';

import { useEffect, useRef, useState } from 'react';

// Easing utilities
export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const range = (v: number, inMin: number, inMax: number, outMin: number, outMax: number) =>
  lerp(outMin, outMax, clamp((v - inMin) / (inMax - inMin), 0, 1));
export const smoothstep = (t: number) => t * t * (3 - 2 * t);
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const pinProgress = (scrollY: number, start: number, height: number) =>
  clamp((scrollY - start) / height, 0, 1);

export type RenderFn = (progress: number) => void;

export function drive(element: HTMLElement, render: RenderFn) {
  let lastProgress = -1;
  let rafId: number;

  function loop() {
    const rect = element.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    // Element is on-screen when bottom > 0 and top < viewportHeight
    const isVisible = rect.bottom > 0 && rect.top < viewportHeight;

    if (isVisible) {
      const progress = pinProgress(
        window.scrollY,
        element.offsetTop - viewportHeight,
        element.offsetHeight
      );

      // Only render when progress changes meaningfully
      if (Math.abs(progress - lastProgress) > 0.001) {
        render(progress);
        lastProgress = progress;
      }
    }

    rafId = requestAnimationFrame(loop);
  }

  rafId = requestAnimationFrame(loop);

  return () => cancelAnimationFrame(rafId);
}

// IntersectionObserver-based reveal hook (lighter weight for simple reveals)
export function useReveal(threshold = 0.1, rootMargin = '0px 0px -10% 0px') {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, isVisible };
}

// Scroll progress hook for a specific element
export function useScrollProgress(elementRef: React.RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    function handleScroll() {
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const p = pinProgress(window.scrollY, element.offsetTop - viewportHeight, element.offsetHeight);
      setProgress(p);
    }

    handleScroll(); // Initial
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [elementRef]);

  return progress;
}

// Lenis scroll instance
let lenisInstance: any = null;

export function initLenis() {
  if (typeof window === 'undefined' || lenisInstance) return lenisInstance;

  // Dynamic import for Lenis
  import('lenis').then(({ default: Lenis }) => {
    lenisInstance = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  });

  return lenisInstance;
}

export function getLenis() {
  return lenisInstance;
}

export function destroyLenis() {
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}