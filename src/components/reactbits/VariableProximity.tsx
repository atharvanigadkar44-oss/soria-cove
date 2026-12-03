'use client';

import { CSSProperties, RefObject, useEffect, useMemo, useRef } from 'react';
import './VariableProximity.css';

function parseFontVariationSettings(settingsStr: string) {
  return new Map(
    settingsStr
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)
      .map(s => {
        const [name, value] = s.split(' ');
        return [name.replace(/['"]/g, ''), parseFloat(value)] as const;
      })
  );
}

export interface VariableProximityProps {
  label: string;
  fromFontVariationSettings?: string;
  toFontVariationSettings?: string;
  containerRef: RefObject<HTMLElement | null>;
  radius?: number;
  falloff?: 'linear' | 'exponential' | 'gaussian';
  className?: string;
  style?: CSSProperties;
}

const VariableProximity = ({
  label,
  fromFontVariationSettings = "'wght' 300, 'opsz' 14",
  toFontVariationSettings = "'wght' 800, 'opsz' 48",
  containerRef,
  radius = 90,
  falloff = 'gaussian',
  className = '',
  style
}: VariableProximityProps) => {
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const mousePositionRef = useRef({ x: -9999, y: -9999 });

  const parsedSettings = useMemo(() => {
    const fromMap = parseFontVariationSettings(fromFontVariationSettings);
    const toMap = parseFontVariationSettings(toFontVariationSettings);
    return Array.from(fromMap.entries()).map(([axis, fromValue]) => ({
      axis,
      fromValue,
      toValue: toMap.get(axis) ?? fromValue
    }));
  }, [fromFontVariationSettings, toFontVariationSettings]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mousePositionRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const handleLeave = () => {
      mousePositionRef.current = { x: -9999, y: -9999 };
    };

    container.addEventListener('pointermove', handleMove);
    container.addEventListener('pointerleave', handleLeave);

    let rafId = 0;
    const update = () => {
      const containerRect = container.getBoundingClientRect();
      const { x, y } = mousePositionRef.current;

      letterRefs.current.forEach(letterEl => {
        if (!letterEl) return;
        const rect = letterEl.getBoundingClientRect();
        const lx = rect.left + rect.width / 2 - containerRect.left;
        const ly = rect.top + rect.height / 2 - containerRect.top;
        const distance = Math.hypot(x - lx, y - ly);

        let factor = 0;
        if (distance < radius) {
          const norm = Math.min(Math.max(1 - distance / radius, 0), 1);
          if (falloff === 'exponential') factor = norm * norm;
          else if (falloff === 'gaussian') factor = Math.exp(-Math.pow(distance / (radius / 2), 2) / 2);
          else factor = norm;
        }

        const settings = parsedSettings
          .map(({ axis, fromValue, toValue }) => `'${axis}' ${(fromValue + (toValue - fromValue) * factor).toFixed(1)}`)
          .join(', ');
        letterEl.style.fontVariationSettings = settings;
      });

      rafId = requestAnimationFrame(update);
    };
    rafId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', handleMove);
      container.removeEventListener('pointerleave', handleLeave);
    };
  }, [containerRef, radius, falloff, parsedSettings]);

  const words = label.split(' ');
  let letterIndex = 0;

  return (
    <span data-testid="reactbits-variable-proximity" className={`variable-proximity inline-block ${className}`} style={style}>
      {words.map((word, wordIdx) => (
        <span key={wordIdx} className="inline-block whitespace-nowrap">
          {word.split('').map(letter => {
            const idx = letterIndex++;
            return (
              <span
                key={idx}
                ref={el => {
                  letterRefs.current[idx] = el;
                }}
                style={{ fontVariationSettings: fromFontVariationSettings }}
                aria-hidden="true"
              >
                {letter}
              </span>
            );
          })}
          {wordIdx < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
      <span className="sr-only">{label}</span>
    </span>
  );
};

export default VariableProximity;
