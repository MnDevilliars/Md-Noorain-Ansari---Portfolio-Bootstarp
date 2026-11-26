import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ArrowUpRight, Sparkles, Code2 } from 'lucide-react';

const SPRITE_SHEET_SRC = '/images/guide-coder-sheet.webp';
const POSTER_SRC = '/images/guide-code.png';

const FRAME_W = 322;
const FRAME_H = 320;
const WRIST_PIVOT_X = 0.882;
const WRIST_PIVOT_Y = 0.555;

const LIFT_DURATION_MS = 360;
const WAVE_DURATION_MS = 1900;
const RETURN_DURATION_MS = 380;
const TOTAL_SEQUENCE_MS = LIFT_DURATION_MS + WAVE_DURATION_MS + RETURN_DURATION_MS;

// Glowing Spring Boot annotations rising cleanly above the laptop screen ONLY while focused coding
const SPRING_BOOT_PARTICLES = [
  { id: 0, token: '@SpringBoot', left: '4%', driftX: -5, riseY: -54, duration: 2.8, delay: 0.0, accent: '#6DB33F' },
  { id: 1, token: '@RestController', left: '16%', driftX: 4, riseY: -64, duration: 3.2, delay: 0.46, accent: '#C6FF5E' },
  { id: 2, token: '@GetMapping', left: '8%', driftX: -4, riseY: -58, duration: 2.9, delay: 0.94, accent: '#8EE8FF' },
  { id: 3, token: '@Service', left: '22%', driftX: 5, riseY: -60, duration: 2.7, delay: 1.4, accent: '#6DB33F' },
  { id: 4, token: '@Autowired', left: '12%', driftX: -4, riseY: -66, duration: 3.1, delay: 1.88, accent: '#C6FF5E' },
  { id: 5, token: 'SpringApp.run()', left: '5%', driftX: 3, riseY: -52, duration: 3.0, delay: 2.34, accent: '#8EE8FF' },
];

const SECTION_SCRIPTS = [
  {
    id: 'home',
    tag: '00 // SPRING BOOT DEV',
    message: 'Hey! Drag the 3D core or run Noorain.java!',
    nextId: 'ganit-kaksha',
    nextLabel: 'Ganit-Kaksha',
  },
  {
    id: 'ganit-kaksha',
    tag: '01 // GANIT-KAKSHA',
    message: '4,500+ learners! Grab the Android APK here.',
    nextId: 'experience',
    nextLabel: 'Experience',
  },
  {
    id: 'experience',
    tag: '02 // XLAYER TECH',
    message: 'Built 40% faster booking & 35% fewer API calls.',
    nextId: 'github',
    nextLabel: 'GitHub Repos',
  },
  {
    id: 'github',
    tag: '03 // REPOSITORIES',
    message: 'Filter Java or JS projects & explore Live demos!',
    nextId: 'skills',
    nextLabel: 'Architecture',
  },
  {
    id: 'skills',
    tag: '04 // ARCHITECTURE',
    message: 'Tap any backend or frontend layer to inspect specs.',
    nextId: 'education',
    nextLabel: 'Credentials',
  },
  {
    id: 'education',
    tag: '05 // MILESTONES',
    message: '200+ DSA problems solved & East Zone Cricket!',
    nextId: 'contact',
    nextLabel: 'Contact',
  },
  {
    id: 'contact',
    tag: '06 // CONNECT',
    message: 'Drop a quick note — lands straight in my inbox!',
    nextId: 'home',
    nextLabel: 'Back to Top',
  },
];

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function getGlowShadow(color) {
  if (color === '#6DB33F') {
    return '0 0 8px rgba(109,179,63,0.95), 0 0 16px rgba(109,179,63,0.5)';
  }
  if (color === '#C6FF5E') {
    return '0 0 8px rgba(198,255,94,0.95), 0 0 16px rgba(198,255,94,0.45)';
  }
  return '0 0 8px rgba(142,232,255,0.9), 0 0 16px rgba(142,232,255,0.4)';
}

export default function GuideCharacter() {
  const reducedMotion = useReducedMotion();
  const [isCoding, setIsCoding] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isBubbleOpen, setIsBubbleOpen] = useState(true);
  const [sheetLoaded, setSheetLoaded] = useState(false);

  const canvasRef = useRef(null);
  const sheetImgRef = useRef(null);
  const waveStartRef = useRef(null);
  const rafRef = useRef(null);
  const isCodingRef = useRef(true);
  const lastSectionRef = useRef(0);

  const drawFrameAtProgress = useCallback((elapsedMs) => {
    const canvas = canvasRef.current;
    const sheet = sheetImgRef.current;
    if (!canvas || !sheet || !sheet.complete || sheet.naturalWidth === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    ctx.clearRect(0, 0, cw, ch);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    if (elapsedMs === null) {
      // Frame 0: rock-steady focused coder looking at laptop
      ctx.drawImage(sheet, 0, 0, FRAME_W, FRAME_H, 0, 0, cw, ch);
      return;
    }

    if (elapsedMs < LIFT_DURATION_MS) {
      const p = easeOutCubic(elapsedMs / LIFT_DURATION_MS);
      const idx = Math.min(9, Math.max(0, Math.round(p * 9)));
      ctx.drawImage(sheet, idx * FRAME_W, 0, FRAME_W, FRAME_H, 0, 0, cw, ch);
      return;
    }

    if (elapsedMs < LIFT_DURATION_MS + WAVE_DURATION_MS) {
      const wp = (elapsedMs - LIFT_DURATION_MS) / WAVE_DURATION_MS;
      // Smooth envelope guarantees 0 deg entry and exit for zero-seam 60fps wrist wave
      const env = Math.min(1, wp / 0.12) * Math.min(1, (1 - wp) / 0.14);
      const deg = (2.0 + 7.5 * Math.sin(wp * Math.PI * 5.0)) * env;
      const rad = (deg * Math.PI) / 180;

      // Frame 10 = clean torso + ear background (without upper palm)
      ctx.drawImage(sheet, 10 * FRAME_W, 0, FRAME_W, FRAME_H, 0, 0, cw, ch);

      // Frame 11 = crisp isolated open waving palm pivoting around wrist socket
      const px = cw * WRIST_PIVOT_X;
      const py = ch * WRIST_PIVOT_Y;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(rad);
      ctx.drawImage(sheet, 11 * FRAME_W, 0, FRAME_W, FRAME_H, -px, -py, cw, ch);
      ctx.restore();
      return;
    }

    const rp = easeInOutCubic(
      Math.min(1, (elapsedMs - (LIFT_DURATION_MS + WAVE_DURATION_MS)) / RETURN_DURATION_MS)
    );
    const idx = Math.min(9, Math.max(0, Math.round((1 - rp) * 9)));
    ctx.drawImage(sheet, idx * FRAME_W, 0, FRAME_W, FRAME_H, 0, 0, cw, ch);
  }, []);

  const stopWaveAnimation = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    waveStartRef.current = null;
    if (!isCodingRef.current) {
      isCodingRef.current = true;
      setIsCoding(true);
    }
    drawFrameAtProgress(null);
  }, [drawFrameAtProgress]);

  const startWave = useCallback(() => {
    if (reducedMotion || !sheetImgRef.current?.complete) return;

    if (isCodingRef.current) {
      isCodingRef.current = false;
      setIsCoding(false);
    }

    waveStartRef.current = performance.now();

    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const tick = (now) => {
      if (waveStartRef.current === null) return;
      const elapsed = now - waveStartRef.current;

      if (elapsed >= TOTAL_SEQUENCE_MS) {
        stopWaveAnimation();
        return;
      }

      drawFrameAtProgress(elapsed);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [reducedMotion, drawFrameAtProgress, stopWaveAnimation]);

  // Preload 12-frame WebP sprite sheet & attach crisp Retina ResizeObserver
  useEffect(() => {
    const img = new window.Image();
    img.src = SPRITE_SHEET_SRC;
    sheetImgRef.current = img;

    const handleLoad = () => {
      setSheetLoaded(true);
      drawFrameAtProgress(null);
    };

    if (img.complete && img.naturalWidth > 0) {
      handleLoad();
    } else {
      img.addEventListener('load', handleLoad);
    }

    const canvas = canvasRef.current;
    let resizeObserver = null;
    if (canvas && typeof ResizeObserver !== 'undefined') {
      const syncSize = () => {
        const rect = canvas.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetW = Math.round(rect.width * dpr);
        const targetH = Math.round(rect.height * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
          if (waveStartRef.current === null) {
            drawFrameAtProgress(null);
          }
        }
      };
      syncSize();
      resizeObserver = new ResizeObserver(syncSize);
      resizeObserver.observe(canvas);
    }

    return () => {
      img.removeEventListener('load', handleLoad);
      resizeObserver?.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [drawFrameAtProgress]);

  // Periodic natural greeting wave (paused completely if reducedMotion)
  useEffect(() => {
    if (reducedMotion || !sheetLoaded || isMinimized) return undefined;

    const initialTimer = setTimeout(() => {
      startWave();
    }, 3000);

    const intervalId = setInterval(() => {
      startWave();
    }, 9500);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalId);
    };
  }, [reducedMotion, sheetLoaded, isMinimized, startWave]);

  // Track active scroll section for desktop-only guide message & gentle wave on section enter
  useEffect(() => {
    let rafId = null;

    const measureSection = () => {
      const anchor = window.scrollY + window.innerHeight * 0.42;
      let matched = 0;

      for (let i = 0; i < SECTION_SCRIPTS.length; i += 1) {
        const el = document.getElementById(SECTION_SCRIPTS[i].id);
        if (el && el.offsetTop <= anchor) {
          matched = i;
        }
      }

      if (matched !== lastSectionRef.current) {
        lastSectionRef.current = matched;
        setActiveIndex(matched);
        if (window.innerWidth >= 768) {
          startWave();
        }
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        measureSection();
        rafId = null;
      });
    };

    measureSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [startWave]);

  const currentScript = SECTION_SCRIPTS[activeIndex];

  const handleCharacterClick = () => {
    startWave();
    if (typeof window !== 'undefined' && window.innerWidth >= 768) {
      setIsBubbleOpen((prev) => !prev);
    }
  };

  const handleJumpNext = (e) => {
    e.stopPropagation();
    const target = document.getElementById(currentScript.nextId);
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
    startWave();
  };

  if (isMinimized) {
    return (
      <motion.button
        type="button"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => {
          setIsMinimized(false);
          setIsBubbleOpen(true);
          setTimeout(() => startWave(), 140);
        }}
        className="fixed bottom-3 right-3 z-40 flex items-center gap-1.5 rounded-full border border-[#6DB33F]/45 bg-[#101417]/95 backdrop-blur-md px-3 py-1.5 text-[10px] font-mono text-[#E9EDF0] shadow-xl hover:border-[#C6FF5E] transition-colors"
        aria-label="Restore Spring Boot developer mascot"
      >
        <Code2 className="w-3 h-3 text-[#C6FF5E]" />
        <span>spring.dev</span>
      </motion.button>
    );
  }

  return (
    <div
      className="pointer-events-none fixed bottom-2 right-2 md:bottom-3 md:right-4 z-40 flex flex-row-reverse items-end gap-2.5 max-w-[calc(100vw-16px)] select-none"
      aria-live="polite"
    >
      {/* Rock-Steady Bottom-Right Chibi Coder (Mobile: 92x91, Desktop: 144x143 / 154x153) */}
      <div className="pointer-events-auto relative shrink-0 group">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsMinimized(true);
          }}
          aria-label="Hide coding developer mascot"
          className="absolute -top-1 right-0 z-30 flex h-4 w-4 md:h-5 md:w-5 items-center justify-center rounded-full border border-white/15 bg-[#101417]/90 text-[#A8B2BC] opacity-80 md:opacity-0 md:group-hover:opacity-100 hover:text-white hover:border-[#C6FF5E]/50 transition-all shadow-md"
        >
          <X className="w-2.5 h-2.5 md:w-3 md:h-3" />
        </button>

        {/* Grounded desk shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0.5 left-[8%] right-[8%] h-3 rounded-full bg-black/65 blur-md"
        />

        <div
          onClick={handleCharacterClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleCharacterClick();
            }
          }}
          aria-label={`Spring Boot developer coding on laptop. Click to wave or toggle desktop guide.`}
          className="relative cursor-pointer w-[114px] h-[113px] md:w-[144px] md:h-[143px] lg:w-[154px] lg:h-[153px]"
        >
          {/* Ambient Spring Boot green screen glow (lit ONLY when looking at laptop) */}
          <motion.div
            aria-hidden="true"
            animate={
              reducedMotion
                ? { opacity: 0.25 }
                : isCoding
                  ? { opacity: [0.36, 0.78, 0.44, 0.72, 0.36] }
                  : { opacity: 0.1 }
            }
            transition={{ duration: isCoding ? 2.4 : 0.25, repeat: isCoding ? Infinity : 0, ease: 'easeInOut' }}
            className="pointer-events-none absolute left-[6%] bottom-[26%] w-[44%] h-[34%] rounded-full bg-[radial-gradient(circle,rgba(109,179,63,0.46)_0%,rgba(198,255,94,0.22)_45%,transparent_75%)] blur-md z-0"
          />

          {/* Glowing Spring Boot Code Emitter — emits ONLY while focused on laptop */}
          <AnimatePresence>
            {isCoding && !reducedMotion && (
              <motion.div
                key="springboot-emitter"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                aria-hidden="true"
                className="pointer-events-none absolute left-[-4%] right-[42%] bottom-[40%] top-[-36%] z-20 overflow-visible"
              >
                {SPRING_BOOT_PARTICLES.map((p) => (
                  <motion.span
                    key={p.id}
                    style={{
                      left: p.left,
                      color: p.accent,
                      textShadow: getGlowShadow(p.accent),
                    }}
                    initial={{ y: 4, x: 0, opacity: 0, scale: 0.65 }}
                    animate={{
                      y: [4, p.riseY * 0.48, p.riseY],
                      x: [0, p.driftX * 0.55, p.driftX],
                      opacity: [0, 0.95, 0.58, 0],
                      scale: [0.75, 1.05, 0.92, 0.72],
                    }}
                    transition={{
                      duration: p.duration,
                      delay: p.delay,
                      repeat: Infinity,
                      ease: 'easeOut',
                      times: [0, 0.28, 0.72, 1],
                    }}
                    className="absolute bottom-0 whitespace-nowrap font-mono font-bold tracking-tight text-[9.5px] md:text-[10.5px] lg:text-[11px]"
                  >
                    {p.token}
                  </motion.span>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Instant poster image while 60fps sheet loads */}
          {!sheetLoaded && (
            <img
              src={POSTER_SRC}
              alt="Spring Boot developer focused coding on laptop"
              draggable={false}
              className="absolute inset-0 z-10 w-full h-full object-contain object-bottom drop-shadow-[0_10px_16px_rgba(0,0,0,0.65)]"
            />
          )}

          {/* High-DPI 60fps Canvas Sprite & Wrist-Pivot Animator (zero shaking, zero alpha dip) */}
          <canvas
            ref={canvasRef}
            className={`relative z-10 w-full h-full drop-shadow-[0_10px_16px_rgba(0,0,0,0.65)] ${
              sheetLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      </div>

      {/* Desktop-Only Section Guide Bubble (`hidden md:block`, zero clutter on mobile) */}
      <div className="hidden md:block">
        <AnimatePresence mode="wait">
          {isBubbleOpen && (
            <motion.div
              key={currentScript.id}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 10, scale: 0.95 }}
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, x: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 8, scale: 0.95 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto relative mb-3 w-[224px] rounded-xl border border-[#C6FF5E]/30 bg-[#101417]/95 backdrop-blur-md p-3 shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
            >
              <span
                aria-hidden="true"
                className="absolute -right-1.5 bottom-4 h-3 w-3 rotate-45 border-r border-t border-[#C6FF5E]/30 bg-[#101417]"
              />

              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="inline-flex items-center gap-1 text-[9px] font-mono uppercase tracking-[0.14em] text-[#C6FF5E]">
                  <Sparkles className="w-2.5 h-2.5 shrink-0" />
                  {!isCoding ? 'HI THERE!' : currentScript.tag}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsBubbleOpen(false);
                  }}
                  aria-label="Close guide message"
                  className="text-[#77828C] hover:text-white transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>

              <p className="text-xs leading-snug text-[#E9EDF0] font-medium">
                {currentScript.message}
              </p>

              <button
                type="button"
                onClick={handleJumpNext}
                className="mt-2 inline-flex items-center gap-1 rounded-md border border-[#C6FF5E]/30 bg-[#C6FF5E]/10 px-2 py-0.5 text-[10px] font-mono font-semibold text-[#C6FF5E] hover:bg-[#C6FF5E] hover:text-[#090B0D] transition-colors"
              >
                <span>Next: {currentScript.nextLabel}</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
