'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, Transition } from 'motion/react';
import './RotatingText.css';

export interface RotatingTextProps {
  texts: string[];
  transition?: Transition;
  rotationInterval?: number;
  staggerDuration?: number;
  mainClassName?: string;
  splitLevelClassName?: string;
  elementLevelClassName?: string;
}

const RotatingText = ({
  texts,
  transition = { type: 'spring', damping: 25, stiffness: 280 },
  rotationInterval = 2800,
  staggerDuration = 0.025,
  mainClassName = '',
  splitLevelClassName = 'overflow-hidden',
  elementLevelClassName = ''
}: RotatingTextProps) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  useEffect(() => {
    if (texts.length <= 1) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setCurrentTextIndex(prev => (prev + 1) % texts.length);
    }, rotationInterval);
    return () => window.clearInterval(id);
  }, [texts.length, rotationInterval]);

  const currentText = texts[currentTextIndex] || '';
  const words = useMemo(() => currentText.split(' '), [currentText]);

  return (
    <motion.span
      data-testid="reactbits-rotating-text"
      className={`text-rotate ${mainClassName}`}
      layout
      transition={transition}
    >
      <span className="text-rotate-sr-only">{currentText}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={currentTextIndex} className="inline-flex flex-wrap" aria-hidden="true">
          {words.map((word, wordIndex) => (
            <span key={`${word}-${wordIndex}`} className={`text-rotate-word ${splitLevelClassName}`}>
              {Array.from(word).map((char, charIndex) => (
                <motion.span
                  key={charIndex}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{
                    ...transition,
                    delay: (wordIndex * 4 + charIndex) * staggerDuration
                  }}
                  className={`text-rotate-element ${elementLevelClassName}`}
                >
                  {char}
                </motion.span>
              ))}
              {wordIndex < words.length - 1 && <span>&nbsp;</span>}
            </span>
          ))}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
};

export default RotatingText;
