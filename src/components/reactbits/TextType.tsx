'use client';

import { ElementType, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './TextType.css';

export interface TextTypeProps {
  text: string | string[];
  as?: ElementType;
  typingSpeed?: number;
  initialDelay?: number;
  pauseDuration?: number;
  deletingSpeed?: number;
  loop?: boolean;
  className?: string;
  showCursor?: boolean;
  cursorCharacter?: string;
  cursorClassName?: string;
}

const TextType = ({
  text,
  as: Component = 'span',
  typingSpeed = 55,
  initialDelay = 400,
  pauseDuration = 2600,
  deletingSpeed = 30,
  loop = true,
  className = '',
  showCursor = true,
  cursorCharacter = '|',
  cursorClassName = ''
}: TextTypeProps) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const cursorRef = useRef<HTMLSpanElement>(null);

  const textArray = Array.isArray(text) ? text : [text];

  useEffect(() => {
    if (!showCursor || !cursorRef.current) return;
    const tween = gsap.to(cursorRef.current, {
      opacity: 0,
      duration: 0.55,
      repeat: -1,
      yoyo: true,
      ease: 'power2.inOut'
    });
    return () => {
      tween.kill();
    };
  }, [showCursor]);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setDisplayedText(textArray[0] || '');
      return;
    }

    let timeout: number;
    const currentText = textArray[currentTextIndex] || '';

    if (displayedText === '' && !isDeleting && currentCharIndex === 0) {
      timeout = window.setTimeout(() => {
        setDisplayedText(currentText.slice(0, 1));
        setCurrentCharIndex(1);
      }, initialDelay);
      return () => window.clearTimeout(timeout);
    }

    if (isDeleting) {
      if (displayedText.length === 0) {
        setIsDeleting(false);
        setCurrentTextIndex(prev => (prev + 1) % textArray.length);
        setCurrentCharIndex(0);
      } else {
        timeout = window.setTimeout(() => {
          setDisplayedText(prev => prev.slice(0, -1));
        }, deletingSpeed);
      }
    } else if (currentCharIndex < currentText.length) {
      timeout = window.setTimeout(() => {
        setDisplayedText(prev => prev + currentText[currentCharIndex]);
        setCurrentCharIndex(prev => prev + 1);
      }, typingSpeed);
    } else if (loop || currentTextIndex < textArray.length - 1) {
      timeout = window.setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
    }

    return () => window.clearTimeout(timeout);
  }, [currentCharIndex, displayedText, isDeleting, currentTextIndex, typingSpeed, deletingSpeed, pauseDuration, initialDelay, loop]);

  return (
    <Component data-testid="reactbits-text-type" className={`text-type ${className}`}>
      <span className="text-type__content">{displayedText}</span>
      {showCursor && (
        <span ref={cursorRef} className={`text-type__cursor ${cursorClassName}`} aria-hidden="true">
          {cursorCharacter}
        </span>
      )}
    </Component>
  );
};

export default TextType;
