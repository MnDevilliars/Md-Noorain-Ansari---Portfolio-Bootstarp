import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  Smartphone,
  Download,
  Youtube,
  CheckCircle2,
  BrainCircuit,
  ShieldCheck,
  BookOpen,
  Server,
  Database,
  Globe,
  QrCode,
  ExternalLink,
  Copy,
  Check,
  X,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { GANIT_KAKSHA } from '../data/portfolioData';
import SpatialCard from './SpatialCard';
import MagneticButton from './MagneticButton';
import ScrambleText from './ScrambleText';
import { ARCHITECTURAL_SPRING, EDITORIAL_EASE, VIEWPORT_CONFIG } from '../utils/motion';

function GooglePlayIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M3.609 1.814C3.252 2.19 3 2.775 3 3.535v16.93c0 .76.252 1.345.609 1.721l.09.083 9.479-9.478v-.223L3.699 1.73l-.09.084z"
        fill="#00E5FF"
      />
      <path
        d="M17.34 16.953l-4.162-4.162v-.223l4.162-4.162.094.054 4.933 2.803c1.408.8 1.408 2.11 0 2.911l-4.933 2.803-.094-.024z"
        fill="#FFD600"
      />
      <path
        d="M13.178 12.568L3.609 22.137c.465.492 1.233.551 2.093.063l11.638-6.613-4.162-4.162v1.143z"
        fill="#FF334B"
      />
      <path
        d="M13.178 11.432l4.162-4.162L5.702 1.8c-.86-.488-1.628-.429-2.093.063l9.569 9.569z"
        fill="#00E676"
      />
    </svg>
  );
}

const TAB_ICONS = {
  student: BookOpen,
  ai: BrainCircuit,
  rbac: ShieldCheck,
  mobile: Smartphone,
};

export default function GanitKakshaShowcase() {
  const [activeTab, setActiveTab] = useState(GANIT_KAKSHA.tabs[0].id);
  const [showQrModal, setShowQrModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const deviceY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const deviceRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-2.5, 0, 2.5]);

  const current = GANIT_KAKSHA.tabs.find((t) => t.id === activeTab) || GANIT_KAKSHA.tabs[0];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(GANIT_KAKSHA.playStoreUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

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

          <div className="inline-flex items-center gap-2 rounded-lg border border-[#C6FF5E]/30 bg-[#151A1E] px-3.5 py-1.5 font-mono text-[11px] text-[#E9EDF0] shadow-[0_0_15px_rgba(198,255,94,0.15)]">
            <span className="h-2 w-2 rounded-full bg-[#C6FF5E] animate-pulse" />
            <span className="text-[#C6FF5E] font-medium">{GANIT_KAKSHA.playStoreStatus}</span>
          </div>
        </motion.div>

        {/* Main Product Architecture Frame */}
        <div className="relative rounded-xl arch-plate-elevated p-6 sm:p-10 overflow-hidden">
          <div className="relative z-10 grid gap-10 lg:grid-cols-12 items-center">
            {/* Left: Feature Storytelling + Architecture + Store CTAs */}
            <div className="lg:col-span-7 min-w-0 space-y-6">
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
                  <div className="text-[10px] font-mono text-[#77828C]">Vercel &amp; Google Play</div>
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

              {/* Google Play Store CTAs & Multi-Device Access */}
              <div className="space-y-3 pt-1">
                <div className="flex flex-wrap items-center gap-3">
                  {/* Primary CTA: Google Play Store link (direct intent for mobile, web link for desktop) */}
                  <MagneticButton
                    href={GANIT_KAKSHA.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-lg bg-[#C6FF5E] px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#090B0D] transition-all hover:brightness-105 shadow-[0_0_20px_rgba(198,255,94,0.25)] hover:shadow-[0_0_28px_rgba(198,255,94,0.45)]"
                  >
                    <GooglePlayIcon className="h-4 w-4 shrink-0" />
                    <span>Get on Google Play</span>
                    <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </MagneticButton>

                  {/* Desktop QR Code quick scanner */}
                  <button
                    type="button"
                    onClick={() => setShowQrModal(true)}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#101417] px-4 py-3.5 font-mono text-xs font-medium text-[#E9EDF0] hover:border-[#C6FF5E]/50 hover:text-[#C6FF5E] transition"
                  >
                    <QrCode className="h-4 w-4 text-[#C6FF5E]" />
                    <span className="hidden sm:inline">Scan QR to Install</span>
                    <span className="sm:hidden">Scan QR</span>
                  </button>

                  {/* YouTube Community */}
                  <a
                    href={GANIT_KAKSHA.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#101417] px-4 py-3.5 font-mono text-xs font-medium text-[#E9EDF0] hover:border-white/30 transition"
                  >
                    <Youtube className="h-4 w-4 text-[#FF0000]" />
                    <span>4.5K+ Subs</span>
                  </a>
                </div>

                {/* Sideload / Direct APK fallback note */}
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#77828C] pt-0.5">
                  <span className="text-[#9BA6B0]">Need manual testing?</span>
                  <a
                    href={GANIT_KAKSHA.apkViewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#C8D3DC] hover:text-[#C6FF5E] transition underline underline-offset-2"
                  >
                    <Download className="h-3 w-3" />
                    Direct APK backup
                  </a>
                  <span className="text-white/20">•</span>
                  <span className="text-[#9BA6B0]">Package: com.ganitkaksha.app</span>
                </div>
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
                        <span className="flex items-center gap-1 rounded border border-[#C6FF5E]/40 bg-[#C6FF5E]/10 px-2 py-0.5 text-[10px] font-mono font-medium text-[#C6FF5E]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF5E] animate-pulse" />
                          Google Play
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
                          <div className="text-[10px] font-mono text-[#77828C]">STORE</div>
                          <div className="text-[11px] font-semibold text-[#C6FF5E]">Play Store Live</div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Hardware Screen Footer CTA */}
                  <a
                    href={GANIT_KAKSHA.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full rounded-lg bg-[#C6FF5E] py-2.5 font-mono text-xs font-bold text-[#090B0D] hover:brightness-105 transition shadow-[0_4px_16px_rgba(198,255,94,0.3)]"
                  >
                    <GooglePlayIcon className="h-4 w-4" />
                    OPEN IN PLAY STORE
                  </a>
                </div>
              </SpatialCard>
            </motion.div>
          </div>
        </div>
      </div>

      {/* QR Code Modal for Desktop / Web Users */}
      <AnimatePresence>
        {showQrModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowQrModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-2xl border border-white/[0.15] bg-[#101417] p-6 shadow-2xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setShowQrModal(false)}
                className="absolute top-4 right-4 rounded-lg p-1.5 text-[#77828C] hover:text-[#E9EDF0] hover:bg-white/[0.08] transition"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Modal Header */}
              <div className="flex items-center gap-2.5 mb-4">
                <div className="p-2 rounded-lg bg-[#C6FF5E]/10 border border-[#C6FF5E]/30">
                  <GooglePlayIcon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#E9EDF0]">
                    Ganit-Kaksha Android App
                  </h3>
                  <p className="font-mono text-[11px] text-[#C6FF5E]">
                    Google Play Store • Official Release
                  </p>
                </div>
              </div>

              {/* Scannable High-Contrast QR Code Card */}
              <div className="bg-white rounded-xl p-4 flex flex-col items-center justify-center shadow-inner">
                <QRCodeSVG
                  value={GANIT_KAKSHA.playStoreUrl}
                  size={190}
                  level="H"
                  includeMargin={false}
                />
              </div>

              {/* Instructions */}
              <p className="text-center text-xs text-[#9BA6B0] mt-4 leading-relaxed">
                Scan this QR code with your phone camera or Google Lens to open Ganit-Kaksha directly on the Google Play Store.
              </p>

              {/* Interactive Action Buttons */}
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#151A1E] py-2.5 font-mono text-xs text-[#E9EDF0] hover:border-[#C6FF5E]/40 hover:text-[#C6FF5E] transition"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C6FF5E]" />
                      <span className="text-[#C6FF5E]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>

                <a
                  href={GANIT_KAKSHA.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-[#C6FF5E] py-2.5 font-mono text-xs font-bold text-[#090B0D] hover:brightness-105 transition"
                >
                  <span>Open Store</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
