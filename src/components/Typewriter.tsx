'use client';

import { useEffect, useState } from 'react';

interface TypewriterProps {
  text: string;
  speed?: number;
  startDelay?: number;
  className?: string;
  onComplete?: () => void;
}

export function Typewriter({
  text,
  speed = 30,
  startDelay = 0,
  className = '',
  onComplete
}: TypewriterProps) {
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let index = 0;
    let timeoutId: NodeJS.Timeout;

    const type = () => {
      if (index <= text.length) {
        setDisplayText(text.slice(0, index));
        index++;
        timeoutId = setTimeout(type, speed);
      } else {
        setIsComplete(true);
        onComplete?.();
      }
    };

    const startTimeout = setTimeout(type, startDelay);

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(startTimeout);
    };
  }, [text, speed, startDelay, onComplete]);

  return (
    <span className={className}>
      {displayText}
      {!isComplete && <span className="inline-block w-2 h-8 bg-[var(--accent)] animate-pulse ml-1" aria-hidden="true" />}
    </span>
  );
}

// Revealing text - each word/char animates in
interface RevealingTextProps {
  text: string;
  splitBy?: 'word' | 'char';
  delay?: number;
  stagger?: number;
  className?: string;
  as?: 'p' | 'h1' | 'h2' | 'h3' | 'span' | 'div';
}

export function RevealingText({
  text,
  splitBy = 'word',
  delay = 0,
  stagger = 50,
  className = '',
  as: Component = 'p'
}: RevealingTextProps) {
  const [visibleIndices, setVisibleIndices] = useState<Set<number>>(new Set());

  useEffect(() => {
    const parts = splitBy === 'word' ? text.split(' ') : text.split('');
    const timeouts: NodeJS.Timeout[] = [];

    parts.forEach((_, index) => {
      const t = setTimeout(() => {
        setVisibleIndices(prev => new Set([...prev, index]));
      }, delay + index * stagger);
      timeouts.push(t);
    });

    return () => timeouts.forEach(t => clearTimeout(t));
  }, [text, splitBy, delay, stagger]);

  const parts = splitBy === 'word' ? text.split(' ') : text.split('');
  const separator = splitBy === 'word' ? ' ' : '';

  return (
    <Component className={className}>
      {parts.map((part, index) => (
        <span
          key={index}
          className={`inline-block transition-all duration-500 ease-out ${
            visibleIndices.has(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: `${delay + index * stagger}ms` }}
        >
          {part}{separator}
        </span>
      ))}
    </Component>
  );
}

// Marquee / scrolling text
interface MarqueeProps {
  children: React.ReactNode;
  speed?: number; // pixels per second
  direction?: 'left' | 'right';
  pauseOnHover?: boolean;
  className?: string;
}

export function Marquee({
  children,
  speed = 50,
  direction = 'left',
  pauseOnHover = true,
  className = ''
}: MarqueeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [animationId, setAnimationId] = useState<number>();
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const content = element.querySelector('.marquee-content') as HTMLElement;
    if (!content) return;

    let position = direction === 'left' ? 0 : -content.scrollWidth;
    const contentWidth = content.scrollWidth;
    const containerWidth = element.clientWidth;

    function animate() {
      if (isPaused) {
        setAnimationId(requestAnimationFrame(animate));
        return;
      }

      if (direction === 'left') {
        position -= speed / 60; // 60fps
        if (position <= -contentWidth) position = containerWidth;
      } else {
        position += speed / 60;
        if (position >= containerWidth) position = -contentWidth;
      }

      content.style.transform = `translateX(${position}px)`;
      setAnimationId(requestAnimationFrame(animate));
    }

    const id = requestAnimationFrame(animate);
    setAnimationId(id);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [speed, direction, isPaused]);

  return (
    <div
      ref={ref}
      className={`overflow-hidden whitespace-nowrap ${className}`}
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
    >
      <div className="marquee-content inline-flex items-center" style={{ willChange: 'transform' }}>
        {children}
        <span aria-hidden="true" style={{ marginLeft: '2rem' }}>{children}</span>
      </div>
    </div>
  );
}

import { useRef } from 'react';