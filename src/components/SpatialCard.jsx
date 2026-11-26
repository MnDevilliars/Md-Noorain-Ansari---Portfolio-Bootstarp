import { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { EDITORIAL_EASE, VIEWPORT_CONFIG, isTouchDevice } from '../utils/motion';

export default function SpatialCard({
  children,
  className = '',
  delay = 0,
  tiltStrength = 7,
  accentColor = 'rgba(198, 255, 94, 0.12)',
}) {
  const cardRef = useRef(null);
  const sheenRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const touchOnly = typeof window !== 'undefined' ? isTouchDevice() : false;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.5 };
  const smoothX = useSpring(mx, springConfig);
  const smoothY = useSpring(my, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [tiltStrength, -tiltStrength]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-tiltStrength, tiltStrength]);

  useEffect(() => {
    const el = cardRef.current;
    const sheen = sheenRef.current;
    if (!el || !sheen || reducedMotion || touchOnly) return;

    let rafId = null;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      mx.set(nx);
      my.set(ny);

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const px = ((nx + 0.5) * 100).toFixed(1);
        const py = ((ny + 0.5) * 100).toFixed(1);
        sheen.style.opacity = '1';
        sheen.style.background = `radial-gradient(380px circle at ${px}% ${py}%, ${accentColor}, transparent 65%)`;
      });
    };

    const onLeave = () => {
      mx.set(0);
      my.set(0);
      if (rafId) cancelAnimationFrame(rafId);
      sheen.style.opacity = '0';
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [mx, my, reducedMotion, touchOnly, accentColor]);

  return (
    <motion.div
      ref={cardRef}
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileTap={reducedMotion ? undefined : { scale: 0.99 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.55, delay, ease: EDITORIAL_EASE }}
      style={
        reducedMotion || touchOnly
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
      }
      className={`group relative overflow-hidden rounded-xl arch-plate transition-colors duration-300 hover:border-white/20 ${className}`}
    >
      {/* Precision architectural corner ticks */}
      <span className="pointer-events-none absolute top-0 left-0 z-20 h-2 w-2 border-t border-l border-transparent transition-colors duration-300 group-hover:border-[#C6FF5E]/70" />
      <span className="pointer-events-none absolute top-0 right-0 z-20 h-2 w-2 border-t border-r border-transparent transition-colors duration-300 group-hover:border-[#C6FF5E]/70" />
      <span className="pointer-events-none absolute bottom-0 left-0 z-20 h-2 w-2 border-b border-l border-transparent transition-colors duration-300 group-hover:border-[#C6FF5E]/50" />
      <span className="pointer-events-none absolute bottom-0 right-0 z-20 h-2 w-2 border-b border-r border-transparent transition-colors duration-300 group-hover:border-[#C6FF5E]/50" />

      {/* Zero-rerender pointer specular sheen */}
      <div
        ref={sheenRef}
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300"
      />

      {children}
    </motion.div>
  );
}

