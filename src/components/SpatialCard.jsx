import { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../utils/motion';

export default function SpatialCard({
  children,
  className = '',
  delay = 0,
  tiltStrength = 7,
  accentColor = 'rgba(198, 255, 94, 0.14)',
}) {
  const cardRef = useRef(null);
  const sheenRef = useRef(null);
  const reducedMotion = useReducedMotion();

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
    if (!el || !sheen || reducedMotion) return;

    let rafId = null;
    let resetTimer = null;

    const applyPosition = (clientX, clientY) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(-0.5, Math.min(0.5, (clientX - rect.left) / rect.width - 0.5));
      const ny = Math.max(-0.5, Math.min(0.5, (clientY - rect.top) / rect.height - 0.5));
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

    const resetCard = (delayMs = 0) => {
      if (resetTimer) clearTimeout(resetTimer);
      if (delayMs > 0) {
        resetTimer = setTimeout(() => {
          mx.set(0);
          my.set(0);
          sheen.style.opacity = '0';
        }, delayMs);
      } else {
        mx.set(0);
        my.set(0);
        if (rafId) cancelAnimationFrame(rafId);
        sheen.style.opacity = '0';
      }
    };

    const onPointerDown = (e) => {
      if (resetTimer) clearTimeout(resetTimer);
      applyPosition(e.clientX, e.clientY);
    };

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return; // handled cleanly on touch down/end so vertical scroll stays smooth
      applyPosition(e.clientX, e.clientY);
    };

    const onPointerUp = (e) => {
      if (e.pointerType === 'touch') {
        resetCard(320);
      }
    };

    const onPointerCancel = () => resetCard(0);
    const onPointerLeave = (e) => {
      if (e.pointerType !== 'touch') {
        resetCard(0);
      }
    };

    el.addEventListener('pointerdown', onPointerDown, { passive: true });
    el.addEventListener('pointermove', onPointerMove, { passive: true });
    el.addEventListener('pointerup', onPointerUp, { passive: true });
    el.addEventListener('pointercancel', onPointerCancel, { passive: true });
    el.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (resetTimer) clearTimeout(resetTimer);
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('pointercancel', onPointerCancel);
      el.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [mx, my, reducedMotion, accentColor]);

  return (
    <motion.div
      ref={cardRef}
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileTap={reducedMotion ? undefined : { scale: 0.99 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.55, delay, ease: EDITORIAL_EASE }}
      style={
        reducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
      }
      className={`group relative overflow-hidden rounded-xl arch-plate transition-colors duration-300 hover:border-white/20 active:border-[#C6FF5E]/40 ${className}`}
    >
      {/* Precision architectural corner ticks */}
      <span className="pointer-events-none absolute top-0 left-0 z-20 h-2 w-2 border-t border-l border-transparent transition-colors duration-300 group-hover:border-[#C6FF5E]/70 group-active:border-[#C6FF5E]/70" />
      <span className="pointer-events-none absolute top-0 right-0 z-20 h-2 w-2 border-t border-r border-transparent transition-colors duration-300 group-hover:border-[#C6FF5E]/70 group-active:border-[#C6FF5E]/70" />
      <span className="pointer-events-none absolute bottom-0 left-0 z-20 h-2 w-2 border-b border-l border-transparent transition-colors duration-300 group-hover:border-[#C6FF5E]/50 group-active:border-[#C6FF5E]/50" />
      <span className="pointer-events-none absolute bottom-0 right-0 z-20 h-2 w-2 border-b border-r border-transparent transition-colors duration-300 group-hover:border-[#C6FF5E]/50 group-active:border-[#C6FF5E]/50" />

      {/* Zero-rerender pointer specular sheen */}
      <div
        ref={sheenRef}
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300"
      />

      {children}
    </motion.div>
  );
}
