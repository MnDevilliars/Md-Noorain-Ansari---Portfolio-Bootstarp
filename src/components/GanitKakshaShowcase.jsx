import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  Smartphone,
  Download,
  ExternalLink,
  Youtube,
  CheckCircle2,
  BrainCircuit,
  ShieldCheck,
  BookOpen,
  Server,
  Database,
  Globe,
} from 'lucide-react';
import { GANIT_KAKSHA } from '../data/portfolioData';
import SpatialCard from './SpatialCard';
import MagneticButton from './MagneticButton';
import ScrambleText from './ScrambleText';
import { ARCHITECTURAL_SPRING, EDITORIAL_EASE, VIEWPORT_CONFIG } from '../utils/motion';

const TAB_ICONS = {
  student: BookOpen,
  ai: BrainCircuit,
  rbac: ShieldCheck,
  mobile: Smartphone,
};

export default function GanitKakshaShowcase() {
  const [activeTab, setActiveTab] = useState(GANIT_KAKSHA.tabs[0].id);
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const deviceY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const deviceRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-2.5, 0, 2.5]);

  const current = GANIT_KAKSHA.tabs.find((t) => t.id === activeTab) || GANIT_KAKSHA.tabs[0];

  return (
    <section ref={sectionRef} id="ganit-kaksha" className="py-24 px-4">
      <div className="mx-auto max-w-6xl">
        {/* Editorial Section Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="mb-10 flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C6FF5E]">
              01 // FLAGSHIP PRODUCT LAUNCH • WEB + ANDROID
            </span>
            <h2 className="mt-2 font-condensed text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#E9EDF0]">
              <ScrambleText text={`${GANIT_KAKSHA.title} Platform`} />
            </h2>
            <p className="mt-3 max-w-2xl text-[#77828C] text-sm sm:text-base leading-relaxed">
              {GANIT_KAKSHA.tagline}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#151A1E] px-3.5 py-1.5 font-mono text-[11px] text-[#E9EDF0]">
            <span className="h-2 w-2 rounded-full bg-[#C6FF5E] animate-pulse" />
            {GANIT_KAKSHA.playStoreStatus}
          </div>
        </motion.div>

        {/* Main Product Architecture Frame */}
        <div className="relative rounded-xl arch-plate-elevated p-6 sm:p-10 overflow-hidden">
          <div className="relative z-10 grid gap-10 lg:grid-cols-12 items-center">
            {/* Left: Feature Storytelling + Architecture + APK Download */}
            <div className="lg:col-span-7 space-y-6">
              {/* Feature Tabs */}
              <div className="flex flex-wrap gap-2">
                {GANIT_KAKSHA.tabs.map((tab) => {
                  const Icon = TAB_ICONS[tab.id] || Smartphone;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative inline-flex items-center gap-2 rounded-lg px-3.5 py-2 font-mono text-xs transition-colors ${
                        isActive
                          ? 'text-[#090B0D] font-semibold'
                          : 'bg-[#101417] border border-white/[0.08] text-[#77828C] hover:text-[#E9EDF0]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="gk-tab"
                          transition={ARCHITECTURAL_SPRING}
                          className="absolute inset-0 rounded-lg bg-[#C6FF5E]"
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5" />
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Tab Story */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                  className="rounded-xl bg-[#090B0D]/75 border border-white/[0.08] p-6"
                >
                  <span className="inline-block rounded border border-[#C6FF5E]/30 bg-[#C6FF5E]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#C6FF5E] mb-3">
                    {current.badge}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#E9EDF0] mb-2">
                    {current.title}
                  </h3>
                  <p className="text-sm text-[#77828C] leading-relaxed mb-4">
                    {current.description}
                  </p>
                  <ul className="space-y-2.5">
                    {current.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E9EDF0]">
                        <CheckCircle2 className="h-4 w-4 text-[#C6FF5E] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              {/* System Pipeline */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-lg bg-[#101417] border border-white/[0.08] p-3">
                  <Globe className="h-4 w-4 text-[#C6FF5E] mx-auto mb-1" />
                  <div className="text-xs font-semibold text-[#E9EDF0]">React + Flutter</div>
                  <div className="text-[10px] font-mono text-[#77828C]">Vercel &amp; Android</div>
                </div>
                <div className="rounded-lg bg-[#101417] border border-white/[0.08] p-3">
                  <Server className="h-4 w-4 text-[#C8D3DC] mx-auto mb-1" />
                  <div className="text-xs font-semibold text-[#E9EDF0]">Node &amp; Express</div>
                  <div className="text-[10px] font-mono text-[#77828C]">Render + AI Eval</div>
                </div>
                <div className="rounded-lg bg-[#101417] border border-white/[0.08] p-3">
                  <Database className="h-4 w-4 text-[#C6FF5E] mx-auto mb-1" />
                  <div className="text-xs font-semibold text-[#E9EDF0]">MongoDB</div>
                  <div className="text-[10px] font-mono text-[#77828C]">Tests &amp; Analytics</div>
                </div>
              </div>

              {/* APK Download & External Links (preserved) */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <MagneticButton
                  href={GANIT_KAKSHA.apkDownloadUrl}
                  download="GanitKaksha_16112026.apk"
                  className="group inline-flex items-center gap-2 rounded-lg bg-[#C6FF5E] px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#090B0D] transition-all hover:brightness-105"
                >
                  <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                  Download Ganit-Kaksha APK
                </MagneticButton>

                <a
                  href={GANIT_KAKSHA.apkViewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#101417] px-4 py-3.5 font-mono text-xs font-medium text-[#E9EDF0] hover:border-[#C6FF5E]/45 hover:text-[#C6FF5E] transition"
                >
                  <Smartphone className="h-4 w-4 text-[#C6FF5E]" />
                  View on Google Drive
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href={GANIT_KAKSHA.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#101417] px-4 py-3.5 font-mono text-xs font-medium text-[#E9EDF0] hover:border-white/30 transition"
                >
                  <Youtube className="h-4 w-4 text-[#C6FF5E]" />
                  4.5K+ Subs Channel
                </a>
              </div>
            </div>

            {/* Right: Scroll-Linked Physical 3D Device Mockup */}
            <motion.div
              style={reducedMotion ? undefined : { y: deviceY, rotateZ: deviceRotate }}
              className="lg:col-span-5 flex justify-center"
            >
              <SpatialCard
                tiltStrength={10}
                className="w-full max-w-[310px] rounded-[2.2rem] border border-white/20 bg-gradient-to-b from-[#232A30] via-[#151A1E] to-[#090B0D] p-3.5 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.85)]"
              >
                {/* Brushed metallic inner bezel highlight */}
                <div className="rounded-[1.75rem] border border-white/[0.08] bg-[#090B0D] p-3.5 space-y-4">
                  {/* Dynamic Island / Hardware Sensor */}
                  <div className="mx-auto h-4 w-24 rounded-full bg-[#151A1E] border border-white/[0.08] flex items-center justify-between px-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3E6B6B]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF5E]" />
                  </div>

                  {/* Screen Content Transitioning with Tab */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-3.5"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-[10px] font-mono text-[#C6FF5E]">GANIT-KAKSHA</div>
                          <div className="font-display text-sm font-bold text-[#E9EDF0]">
                            {current.label}
                          </div>
                        </div>
                        <span className="rounded border border-[#C6FF5E]/30 bg-[#C6FF5E]/10 px-2 py-0.5 text-[10px] font-mono text-[#C6FF5E]">
                          v1.0 APK
                        </span>
                      </div>

                      <div className="relative h-32 overflow-hidden rounded-xl border border-white/[0.08]">
                        <img
                          src="/images/project-img-1.webp"
                          alt="Ganit-Kaksha App Preview"
                          className="h-full w-full object-cover opacity-85"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#090B0D] via-transparent to-transparent" />
                        <div className="absolute bottom-2 left-2.5 font-mono text-[10px] text-[#E9EDF0]">
                          4,500+ Active Learners
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="rounded-lg bg-[#151A1E] p-2.5 border border-white/[0.06]">
                          <div className="text-[10px] font-mono text-[#77828C]">ACCESS</div>
                          <div className="text-[11px] font-semibold text-[#E9EDF0]">Admin / Teacher / Student</div>
                        </div>
                        <div className="rounded-lg bg-[#151A1E] p-2.5 border border-white/[0.06]">
                          <div className="text-[10px] font-mono text-[#77828C]">EVALUATION</div>
                          <div className="text-[11px] font-semibold text-[#C6FF5E]">AI Short-Answer</div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Hardware Screen Footer CTA */}
                  <a
                    href={GANIT_KAKSHA.apkDownloadUrl}
                    download="GanitKaksha_16112026.apk"
                    className="flex items-center justify-center gap-2 w-full rounded-lg bg-[#C6FF5E] py-2.5 font-mono text-xs font-bold text-[#090B0D] hover:brightness-105 transition"
                  >
                    <Download className="h-3.5 w-3.5" />
                    INSTALL ANDROID APK
                  </a>
                </div>
              </SpatialCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
