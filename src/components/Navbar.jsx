import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ARCHITECTURAL_SPRING, EDITORIAL_EASE } from '../utils/motion';
import MagneticButton from './MagneticButton';

const NAV_ITEMS = [
  { id: 'home', label: 'Index' },
  { id: 'ganit-kaksha', label: 'Ganit-Kaksha' },
  { id: 'experience', label: 'Experience' },
  { id: 'github', label: 'GitHub' },
  { id: 'skills', label: 'Architecture' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 30);
        const scrollPos = window.scrollY + 150;
        for (const item of [...NAV_ITEMS].reverse()) {
          const el = document.getElementById(item.id);
          if (el && el.offsetTop <= scrollPos) {
            setActive(item.id);
            break;
          }
        }
        raf = null;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-xl px-4 py-2.5 transition-all duration-300 ${
          scrolled
            ? 'bg-[#101417]/90 backdrop-blur-md border border-white/[0.09] shadow-2xl shadow-black/50'
            : 'bg-[#101417]/55 backdrop-blur-sm border border-white/[0.06]'
        }`}
      >
        {/* Brand */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C6FF5E] text-[#090B0D] transition-transform group-hover:scale-105">
            <Terminal className="h-4 w-4 stroke-[2.5]" />
          </div>
          <div className="leading-tight">
            <span className="font-mono text-xs font-semibold tracking-wide text-[#E9EDF0] block">
              {PROFILE.shortName.toUpperCase()}<span className="text-[#C6FF5E]">.DEV</span>
            </span>
            <span className="text-[10px] font-mono text-[#77828C] hidden sm:block">
              SYS // JAVA &amp; FULL-STACK
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setActive(item.id)}
                  className={`relative px-3.5 py-1.5 font-mono text-xs transition-colors rounded-lg ${
                    isActive ? 'text-[#C6FF5E]' : 'text-[#77828C] hover:text-[#E9EDF0]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={ARCHITECTURAL_SPRING}
                      className="absolute inset-0 rounded-lg bg-[#C6FF5E]/10 border border-[#C6FF5E]/25"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA */}
        <div className="flex items-center gap-2">
          <MagneticButton
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#C6FF5E] px-3.5 py-2 font-mono text-xs font-semibold text-[#090B0D] transition-all hover:brightness-105"
          >
            <Download className="h-3.5 w-3.5" />
            CV.PDF
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden rounded-lg p-2 text-[#E9EDF0] hover:bg-white/5"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-xl arch-plate-elevated p-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => {
                    setActive(item.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-lg px-4 py-2.5 font-mono text-xs ${
                    active === item.id
                      ? 'bg-[#C6FF5E]/15 text-[#C6FF5E] border border-[#C6FF5E]/25'
                      : 'text-[#E9EDF0] hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#C6FF5E] px-4 py-2.5 font-mono text-xs font-semibold text-[#090B0D]"
              >
                <Download className="h-4 w-4" />
                Download CV.PDF
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
