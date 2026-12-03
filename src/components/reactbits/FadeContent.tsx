'use client';

import { ReactNode, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface FadeContentProps {
  children: ReactNode;
  blur?: boolean;
  duration?: number;
  ease?: string;
  delay?: number;
  threshold?: number;
  initialOpacity?: number;
  yOffset?: number;
  className?: string;
}

const FadeContent = ({
  children,
  blur = false,
  duration = 0.9,
  ease = 'power3.out',
  delay = 0,
  threshold = 0.1,
  initialOpacity = 0,
  yOffset = 22,
  className = ''
}: FadeContentProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(el, { opacity: 1, y: 0, filter: 'blur(0px)' });
      return;
    }

    const tween = gsap.fromTo(
      el,
      {
        opacity: initialOpacity,
        y: yOffset,
        filter: blur ? 'blur(8px)' : 'blur(0px)'
      },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration,
        delay: delay / 1000,
        ease,
        clearProps: 'filter,transform',
        scrollTrigger: {
          trigger: el,
          start: `top ${(1 - threshold) * 100}%`,
          once: true
        }
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [blur, duration, ease, delay, threshold, initialOpacity, yOffset]);

  return (
    <div ref={ref} data-testid="reactbits-fade-content" className={className}>
      {children}
    </div>
  );
};

export default FadeContent;
