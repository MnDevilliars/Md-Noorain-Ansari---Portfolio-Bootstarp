import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const SECTIONS = [
  { id: 'home', tag: '00 // INDEX' },
  { id: 'ganit-kaksha', tag: '01 // GANIT-KAKSHA' },
  { id: 'experience', tag: '02 // EXPERIENCE' },
  { id: 'github', tag: '03 // REPOSITORIES' },
  { id: 'projects', tag: '04 // CASE STUDIES' },
  { id: 'skills', tag: '05 // ARCHITECTURE' },
  { id: 'education', tag: '06 // CREDENTIALS' },
  { id: 'contact', tag: '07 // CONNECT' },
];

export default function ScrollProgressHUD() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  const coordsRef = useRef(null);
  const percentRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    let pointerRaf = null;
    let scrollRaf = null;

    const onMove = (e) => {
      if (pointerRaf) return;
      pointerRaf = requestAnimationFrame(() => {
        if (coordsRef.current) {
          coordsRef.current.textContent = `${e.clientX},${e.clientY}`;
        }
        pointerRaf = null;
      });
    };

    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.round((window.scrollY / docHeight) * 100) : 0;
        if (percentRef.current) {
          percentRef.current.textContent = `${pct}%`;
        }
        if (sectionRef.current) {
          const pos = window.scrollY + 200;
          for (let i = SECTIONS.length - 1; i >= 0; i--) {
            const el = document.getElementById(SECTIONS[i].id);
            if (el && el.offsetTop <= pos) {
              sectionRef.current.textContent = SECTIONS[i].tag;
              break;
            }
          }
        }
        scrollRaf = null;
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      if (pointerRaf) cancelAnimationFrame(pointerRaf);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-[#C6FF5E] shadow-[0_0_10px_rgba(198,255,94,0.65)]"
      />

      <div className="pointer-events-none fixed bottom-4 right-4 z-40 hidden lg:flex items-center gap-3 rounded-lg border border-white/[0.08] bg-[#101417]/90 backdrop-blur-md px-3.5 py-2 text-[11px] font-mono text-[#77828C] shadow-xl">
        <span className="flex items-center gap-1.5 text-[#C6FF5E]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF5E] animate-pulse" />
          <span ref={sectionRef}>00 // INDEX</span>
        </span>
        <span className="text-white/15">|</span>
        <span>
          xy: <span ref={coordsRef} className="text-[#E9EDF0]">0,0</span>
        </span>
        <span className="text-white/15">|</span>
        <span>
          depth: <span ref={percentRef} className="text-[#E9EDF0]">0%</span>
        </span>
      </div>
    </>
  );
}
