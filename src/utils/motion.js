export const ARCHITECTURAL_SPRING = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
  mass: 0.8,
};

export const GENTLE_SPRING = {
  type: 'spring',
  stiffness: 180,
  damping: 26,
};

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  margin: '-60px',
};

export const FADE_UP_VARIANT = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const STAGGER_CONTAINER = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

export function isTouchDevice() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0
  );
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function supportsWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

