'use client';

import { useEffect, useRef } from 'react';
import { useInView, useMotionValue, useSpring } from 'motion/react';

export interface CountUpProps {
  to: number;
  from?: number;
  direction?: 'up' | 'down';
  delay?: number;
  duration?: number;
  className?: string;
  startWhen?: boolean;
  separator?: string;
  decimals?: number;
  suffix?: string;
  onStart?: () => void;
  onEnd?: () => void;
}

const CountUp = ({
  to,
  from = 0,
  direction = 'up',
  delay = 0,
  duration = 2,
  className = '',
  startWhen = true,
  separator = ',',
  decimals = 0,
  suffix = '',
  onStart,
  onEnd
}: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(direction === 'down' ? to : from);
  const damping = 20 + 40 * (1 / Math.max(0.4, duration));
  const stiffness = 100 * (1 / Math.max(0.4, duration));
  const springValue = useSpring(motionValue, { damping, stiffness });
  const isInView = useInView(ref, { once: true, amount: 'some' });

  const formatNumber = (value: number) => {
    const fixed = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
    const parts = fixed.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, separator);
    return `${parts.join('.')}${suffix}`;
  };

  useEffect(() => {
    if (ref.current) {
      ref.current.textContent = formatNumber(direction === 'down' ? to : from);
    }
  }, [from, to, direction, decimals, separator, suffix]);

  useEffect(() => {
    if (!isInView || !startWhen) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      if (ref.current) ref.current.textContent = formatNumber(to);
      return;
    }

    onStart?.();
    const timeoutId = window.setTimeout(() => {
      motionValue.set(direction === 'down' ? from : to);
    }, delay * 1000);

    const endTimeoutId = window.setTimeout(() => {
      onEnd?.();
    }, delay * 1000 + duration * 1000);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearTimeout(endTimeoutId);
    };
  }, [isInView, startWhen, motionValue, direction, from, to, delay, duration]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', latest => {
      if (ref.current) {
        ref.current.textContent = formatNumber(latest);
      }
    });
    return () => unsubscribe();
  }, [springValue, decimals, separator, suffix]);

  return <span ref={ref} data-testid="reactbits-countup" className={`tabular-nums ${className}`} />;
};

export default CountUp;
