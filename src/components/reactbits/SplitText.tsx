'use client';

import { CSSProperties, ElementType, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText as GSAPSplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, GSAPSplitText, useGSAP);

export interface SplitTextProps {
  text?: string;
  tag?: ElementType;
  className?: string;
  effect?: 'rise' | 'fade' | 'blur' | 'flip' | 'pop' | 'skew' | 'wave';
  trigger?: 'view' | 'load' | 'hover' | 'click';
  loop?: boolean;
  loopDelay?: number;
  hoverEffect?: 'none' | 'lift' | 'wave';
  color?: string;
  accentColor?: string;
  delay?: number;
  duration?: number;
  ease?: string | ((t: number) => number);
  splitType?: string;
  staggerFrom?: 'start' | 'center' | 'end' | 'edges' | 'random';
  mask?: boolean;
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  threshold?: number;
  rootMargin?: string;
  textAlign?: CSSProperties['textAlign'];
  onLetterAnimationComplete?: () => void;
}

const SplitText = ({
  text = '',
  className = '',
  delay = 50,
  duration = 1.25,
  ease,
  splitType = 'chars',
  effect = 'rise',
  trigger = 'view',
  loop = false,
  loopDelay = 1.5,
  hoverEffect = 'none',
  staggerFrom = 'start',
  mask = false,
  color,
  accentColor,
  from,
  to,
  threshold = 0.1,
  rootMargin = '-80px',
  textAlign = 'center',
  tag = 'p',
  onLetterAnimationComplete
}: SplitTextProps) => {
  const ref = useRef<HTMLElement>(null);
  const onCompleteRef = useRef(onLetterAnimationComplete);
  onCompleteRef.current = onLetterAnimationComplete;
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (document.fonts.status === 'loaded') {
      setFontsLoaded(true);
    } else {
      document.fonts.ready.then(() => setFontsLoaded(true)).catch(() => setFontsLoaded(true));
    }
  }, []);

  useGSAP(
    () => {
      if (!ref.current || !text || !fontsLoaded) return;
      const el = ref.current;
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      if (reduce) {
        gsap.set(el, { opacity: 1 });
        return;
      }

      const splitInstance = new GSAPSplitText(el, {
        type: splitType,
        smartWrap: true,
        autoSplit: splitType === 'lines',
        linesClass: 'split-line',
        wordsClass: 'split-word',
        charsClass: 'split-char'
      });

      const targets =
        (splitType.includes('chars') && splitInstance.chars?.length
          ? splitInstance.chars
          : splitType.includes('words') && splitInstance.words?.length
            ? splitInstance.words
            : splitInstance.lines) || [];

      if (!targets.length) return;

      if (mask) {
        targets.forEach((t: Element) => {
          const h = t as HTMLElement;
          h.style.overflow = 'hidden';
          h.style.display = 'inline-block';
        });
      }

      const presetFrom: Record<string, gsap.TweenVars> = {
        rise: { opacity: 0, y: 40 },
        fade: { opacity: 0 },
        blur: { opacity: 0, filter: 'blur(10px)', y: 12 },
        flip: { opacity: 0, rotationX: -80, transformOrigin: '50% 100%' },
        pop: { opacity: 0, scale: 0.72 },
        skew: { opacity: 0, y: 28, skewY: 6 },
        wave: { opacity: 0, y: 26, rotation: -6 }
      };
      const presetTo: Record<string, gsap.TweenVars> = {
        rise: { opacity: 1, y: 0, ease: ease || 'power3.out' },
        fade: { opacity: 1, ease: ease || 'power2.out' },
        blur: { opacity: 1, filter: 'blur(0px)', y: 0, ease: ease || 'power3.out' },
        flip: { opacity: 1, rotationX: 0, ease: ease || 'power3.out' },
        pop: { opacity: 1, scale: 1, ease: ease || 'back.out(1.6)' },
        skew: { opacity: 1, y: 0, skewY: 0, ease: ease || 'power3.out' },
        wave: { opacity: 1, y: 0, rotation: 0, ease: ease || 'sine.out' }
      };

      const startVars = from ? { ...from } : { ...(presetFrom[effect] || presetFrom.rise) };
      const endVars = to ? { ...to } : { ...(presetTo[effect] || presetTo.rise) };
      if (accentColor) {
        startVars.color = accentColor;
        endVars.color = color || 'inherit';
      } else if (color) {
        endVars.color = color;
      }

      const play = (useScrollTrigger: boolean) => {
        const tl = gsap.timeline({
          repeat: loop ? -1 : 0,
          repeatDelay: loop ? loopDelay : 0,
          scrollTrigger: useScrollTrigger
            ? {
                trigger: el,
                start: `top ${(1 - threshold) * 100}%`,
                end: `bottom ${rootMargin}`,
                once: true
              }
            : undefined,
          onComplete: () => onCompleteRef.current?.()
        });

        tl.fromTo(
          targets,
          startVars,
          {
            ...endVars,
            duration,
            stagger: { each: delay / 1000, from: staggerFrom },
            clearProps: accentColor ? undefined : 'transform,filter'
          }
        );
        return tl;
      };

      let timeline: gsap.core.Timeline | undefined;
      if (trigger === 'load') {
        timeline = play(false);
      } else if (trigger === 'view') {
        timeline = play(true);
      } else {
        timeline = play(true);
      }

      const replay = () => {
        timeline?.restart();
      };

      const onPointerMove = (e: PointerEvent) => {
        if (hoverEffect === 'none') return;
        const rect = el.getBoundingClientRect();
        const cursorX = e.clientX - rect.left;
        targets.forEach((node: Element) => {
          const item = node as HTMLElement;
          const r = item.getBoundingClientRect();
          const cx = r.left - rect.left + r.width / 2;
          const dist = Math.abs(cursorX - cx);
          const force = Math.max(0, 1 - dist / 110);
          gsap.to(item, {
            y: hoverEffect === 'lift' ? -10 * force : -6 * Math.sin(force * Math.PI),
            duration: 0.25,
            ease: 'power2.out'
          });
        });
      };

      const onPointerLeave = () => {
        if (hoverEffect === 'none') return;
        gsap.to(targets, { y: 0, duration: 0.35, ease: 'power3.out' });
      };

      if (trigger === 'hover') el.addEventListener('pointerenter', replay);
      if (trigger === 'click') el.addEventListener('click', replay);
      if (hoverEffect !== 'none') {
        el.addEventListener('pointermove', onPointerMove);
        el.addEventListener('pointerleave', onPointerLeave);
      }

      return () => {
        if (trigger === 'hover') el.removeEventListener('pointerenter', replay);
        if (trigger === 'click') el.removeEventListener('click', replay);
        if (hoverEffect !== 'none') {
          el.removeEventListener('pointermove', onPointerMove);
          el.removeEventListener('pointerleave', onPointerLeave);
        }
        timeline?.kill();
        splitInstance.revert();
      };
    },
    {
      dependencies: [text, delay, duration, splitType, effect, trigger, loop, loopDelay, hoverEffect, staggerFrom, mask, fontsLoaded],
      scope: ref
    }
  );

  const Tag = tag;
  return (
    <Tag
      ref={ref}
      data-testid="reactbits-split-text"
      style={{
        textAlign,
        wordWrap: 'break-word',
        willChange: 'transform, opacity'
      }}
      className={`split-parent inline-block ${className}`}
    >
      {text}
    </Tag>
  );
};

export default SplitText;
