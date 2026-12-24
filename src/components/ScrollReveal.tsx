'use client';

import { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  threshold?: number;
  rootMargin?: string;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  threshold = 0.1,
  rootMargin = '0px 0px -10% 0px',
  className = ''
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Add delay for staggered reveals
          setTimeout(() => setIsVisible(true), delay);
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [delay, threshold, rootMargin]);

  return (
    <div
      ref={ref}
      className={`${isVisible ? 'visible' : ''} reveal ${className}`}
    >
      {children}
    </div>
  );
}

// Staggered reveal for lists
interface StaggeredRevealProps {
  children: React.ReactNode;
  baseDelay?: number;
  staggerDelay?: number;
  className?: string;
}

export function StaggeredReveal({
  children,
  baseDelay = 0,
  staggerDelay = 100,
  className = ''
}: StaggeredRevealProps) {
  const childArray = Array.isArray(children) ? children : [children];

  return (
    <div className={className}>
      {childArray.map((child, index) => (
        <ScrollReveal key={index} delay={baseDelay + index * staggerDelay}>
          {child}
        </ScrollReveal>
      ))}
    </div>
  );
}