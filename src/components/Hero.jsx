import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  Phone,
  Youtube,
  Move3d,
} from 'lucide-react';
import { PROFILE, METRICS } from '../data/portfolioData';
import ThreeHeroObject from './ThreeHeroObject';
import LiveCodeTerminal from './LiveCodeTerminal';
import MagneticButton from './MagneticButton';
import { EDITORIAL_EASE } from '../utils/motion';

function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const isFloat = !Number.isInteger(target);
    const duration = 1200;
    const steps = 36;
    const increment = target / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(isFloat ? Number(start.toFixed(1)) : Math.floor(start));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative pt-28 pb-20 lg:pt-36 lg:pb-24 px-4">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Editorial Engineering Composition */}
          <div className="relative lg:col-span-7 min-w-0 space-y-6">
            {/* Soft readability scrim behind hero text so 3D background never mixes with copy */}
            <div
              className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl"
              style={{
                background:
                  'radial-gradient(ellipse at 40% 45%, rgba(9,11,13,0.82) 0%, rgba(9,11,13,0.45) 60%, transparent 100%)',
              }}
            />
            {/* Live Status Coordinate Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 rounded-lg border border-white/[0.08] bg-[#151A1E] px-3.5 py-1.5 font-mono text-[11px] text-[#E9EDF0]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C6FF5E] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C6FF5E]" />
              </span>
              <span className="text-[#77828C]">STATUS:</span>
              <span>{PROFILE.availability}</span>
            </motion.div>

            {/* Condensed Dramatic Headline */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
            >
              <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#77828C] mb-2">
                00 // SOFTWARE ARCHITECT &amp; FULL-STACK ENGINEER
              </div>
              <h1 className="font-condensed text-5xl sm:text-7xl lg:text-[5.25rem] font-extrabold uppercase tracking-tight text-[#E9EDF0] leading-[0.95]">
                {PROFILE.name.split(' ').slice(0, 2).join(' ')}{' '}
                <span className="text-[#C6FF5E]">
                  {PROFILE.name.split(' ').slice(2).join(' ')}
                </span>
              </h1>
            </motion.div>

            {/* Role Ticker */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: EDITORIAL_EASE }}
              className="flex items-center gap-3 font-mono text-sm sm:text-base text-[#E9EDF0] h-7"
            >
              <span className="text-[#C6FF5E]">&gt;_</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  {PROFILE.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            {/* Summary */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EDITORIAL_EASE }}
              className="max-w-xl text-sm sm:text-base leading-relaxed text-[#B4BEC6]"
            >
              {PROFILE.summary}
            </motion.p>

            {/* Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <MagneticButton
                href="#ganit-kaksha"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#C6FF5E] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#090B0D] transition-all hover:brightness-105"
              >
                Explore Ganit-Kaksha
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#151A1E] px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider text-[#E9EDF0] transition-colors hover:border-[#C6FF5E]/50 hover:text-[#C6FF5E]"
              >
                <Download className="h-4 w-4 text-[#C6FF5E]" />
                Download CV
              </MagneticButton>

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 px-3 py-3 font-mono text-xs text-[#77828C] hover:text-[#E9EDF0] transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#C6FF5E]" />
                {PROFILE.phone}
              </a>
            </motion.div>

            {/* Meta & Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex flex-wrap items-center gap-5 pt-2 text-xs font-mono text-[#77828C]"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#C6FF5E]" />
                {PROFILE.location}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/[0.08] bg-[#151A1E] p-2 text-[#E9EDF0] transition hover:border-[#C6FF5E]/50 hover:text-[#C6FF5E]"
                  aria-label="GitHub"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/[0.08] bg-[#151A1E] p-2 text-[#E9EDF0] transition hover:border-[#C6FF5E]/50 hover:text-[#C6FF5E]"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/[0.08] bg-[#151A1E] p-2 text-[#E9EDF0] transition hover:border-[#C6FF5E]/50 hover:text-[#C6FF5E]"
                  aria-label="YouTube"
                >
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Precision 3D Artifact & Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <div className="relative flex items-center justify-center w-72 h-72 sm:w-96 sm:h-96">
              {/* Interactive Three.js WebGL Precision Artifact */}
              <div className="absolute inset-0 z-10">
                <ThreeHeroObject />
              </div>

              {/* Center Portrait Plate */}
              <div className="pointer-events-none relative z-20 h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-full border border-[#C6FF5E]/50 shadow-[0_0_30px_rgba(0,0,0,0.75)] bg-[#101417]">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Subtle Technical Corner Telemetry (desktop safe) */}
              <div className="pointer-events-none hidden sm:flex absolute top-3 right-2 z-30 items-center gap-2 rounded-md border border-white/[0.08] bg-[#101417]/90 px-2.5 py-1 font-mono text-[10px] text-[#E9EDF0]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF5E]" />
                JAVA // SPRING BOOT
              </div>
              <div className="pointer-events-none hidden sm:flex absolute bottom-4 left-2 z-30 items-center gap-2 rounded-md border border-white/[0.08] bg-[#101417]/90 px-2.5 py-1 font-mono text-[10px] text-[#77828C]">
                ANGULAR / REACT / FLUTTER
              </div>
            </div>

            <div className="mt-2 inline-flex items-center gap-2 rounded-md border border-white/[0.08] bg-[#101417]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#77828C]">
              <Move3d className="h-3.5 w-3.5 text-[#C6FF5E]" />
              Drag 3D Core • Interactive Artifact
            </div>
          </motion.div>
        </div>

        {/* Architectural Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: EDITORIAL_EASE }}
          className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {METRICS.map((m, i) => (
            <div
              key={m.label}
              className="arch-plate rounded-xl p-5 transition-colors hover:border-white/20"
            >
              <div className="font-mono text-[10px] text-[#77828C] mb-1">
                0{i + 1} // METRIC
              </div>
              <div className="font-condensed text-3xl sm:text-4xl font-bold text-[#E9EDF0]">
                <AnimatedCounter target={m.value} suffix={m.suffix} />
              </div>
              <div className="mt-1 text-xs font-semibold text-[#C6FF5E]">{m.label}</div>
              <div className="text-[11px] font-mono text-[#77828C]">{m.sub}</div>
            </div>
          ))}
        </motion.div>

        {/* Interactive IDE Code Terminal */}
        <LiveCodeTerminal />
      </div>
    </section>
  );
}
