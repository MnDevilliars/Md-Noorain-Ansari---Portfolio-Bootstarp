import { useEffect, useRef, useState, useCallback } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/[]{}';

export default function ScrambleText({ text, className = '' }) {
  const ref = useRef(null);
  const intervalRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(text);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const runScramble = useCallback(() => {
    if (reducedMotion) {
      setDisplay(text);
      return;
    }
    clearTimer();
    let iteration = 0;
    intervalRef.current = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );
      iteration += 0.75;
      if (iteration >= text.length) {
        setDisplay(text);
        clearTimer();
      }
    }, 20);
  }, [text, reducedMotion, clearTimer]);

  useEffect(() => {
    if (isInView) {
      runScramble();
    }
    return clearTimer;
  }, [isInView, runScramble, clearTimer]);

  return (
    <span
      ref={ref}
      onMouseEnter={runScramble}
      className={`inline-block cursor-default ${className}`}
    >
      {display}
    </span>
  );
}
