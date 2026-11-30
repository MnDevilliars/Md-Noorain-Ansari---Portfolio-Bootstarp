import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Play, Copy, Check } from 'lucide-react';
import { ARCHITECTURAL_SPRING, EDITORIAL_EASE } from '../utils/motion';

const TABS = [
  {
    id: 'java',
    filename: 'Noorain.java',
    lang: 'Spring Boot 3',
    lines: [
      { ln: 1, code: '@RestController', color: 'text-[#C6FF5E]' },
      { ln: 2, code: '@RequestMapping("/api/v1/developer")', color: 'text-[#C6FF5E]' },
      { ln: 3, code: 'public class MdNoorainAnsari {', color: 'text-[#E9EDF0]' },
      { ln: 4, code: '  private final String role = "Java & Full-Stack";', color: 'text-[#C8D3DC]' },
      { ln: 5, code: '  private final int dsaSolved = 200;', color: 'text-[#E9EDF0]' },
      { ln: 6, code: '  private final List<String> stack = List.of(', color: 'text-[#C8D3DC]' },
      { ln: 7, code: '    "Spring Boot", "Angular 15", "React", "Flutter"', color: 'text-[#77828C]' },
      { ln: 8, code: '  );', color: 'text-[#C8D3DC]' },
      { ln: 9, code: '}', color: 'text-[#E9EDF0]' },
    ],
    output: '[200 OK] Spring Context initialized • 200+ DSA Verified • XLAYER Technologies',
    execTime: '14ms',
  },
  {
    id: 'ts',
    filename: 'ganitKaksha.ts',
    lang: 'TypeScript',
    lines: [
      { ln: 1, code: 'export const ganitKaksha = {', color: 'text-[#E9EDF0]' },
      { ln: 2, code: '  community: "4,500+ YouTube Subscribers",', color: 'text-[#C6FF5E]' },
      { ln: 3, code: '  roles: ["Admin", "Teacher", "Student"],', color: 'text-[#C8D3DC]' },
      { ln: 4, code: '  aiGrading: true, // Short-answer evaluation', color: 'text-[#77828C]' },
      { ln: 5, code: '  androidApp: "Live on Google Play Store",', color: 'text-[#C6FF5E]' },
      { ln: 6, code: '  deploy: { web: "Vercel", api: "Render" }', color: 'text-[#C8D3DC]' },
      { ln: 7, code: '} as const;', color: 'text-[#E9EDF0]' },
    ],
    output: '[ONLINE] Web (Vercel) + REST API (Render) + Google Play App live',
    execTime: '9ms',
  },
];

export default function LiveCodeTerminal() {
  const [activeTab, setActiveTab] = useState('java');
  const [ran, setRan] = useState(false);
  const [copied, setCopied] = useState(false);

  const current = TABS.find((t) => t.id === activeTab) || TABS[0];

  const handleCopy = () => {
    const raw = current.lines.map((l) => l.code).join('\n');
    navigator.clipboard.writeText(raw);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4, ease: EDITORIAL_EASE }}
      className="mt-10 rounded-xl arch-plate-elevated overflow-hidden"
    >
      {/* Realistic Editor Titlebar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#101417] px-4 py-2.5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#C6FF5E]/70" />
          </div>

          <div className="flex items-center gap-1">
            {TABS.map((t) => {
              const isTab = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(t.id);
                    setRan(false);
                  }}
                  className={`relative rounded-md px-3 py-1 font-mono text-xs transition ${
                    isTab ? 'text-[#E9EDF0]' : 'text-[#77828C] hover:text-[#E9EDF0]'
                  }`}
                >
                  {isTab && (
                    <motion.span
                      layoutId="ide-tab"
                      transition={ARCHITECTURAL_SPRING}
                      className="absolute inset-0 rounded-md bg-[#1B2227] border border-white/[0.08]"
                    />
                  )}
                  <span className="relative z-10">{t.filename}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline font-mono text-[10px] text-[#77828C] mr-1">
            {current.lang}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-[#151A1E] px-2.5 py-1 font-mono text-[11px] text-[#E9EDF0] hover:border-white/20 transition"
          >
            {copied ? <Check className="h-3 w-3 text-[#C6FF5E]" /> : <Copy className="h-3 w-3 text-[#77828C]" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button
            type="button"
            onClick={() => setRan(true)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#C6FF5E] px-3 py-1 font-mono text-[11px] font-semibold text-[#090B0D] hover:brightness-105 transition active:scale-95"
          >
            <Play className="h-3 w-3 fill-[#090B0D]" />
            Run
          </button>
        </div>
      </div>

      {/* Code Viewport */}
      <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto bg-[#090B0D]/75">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.18 }}
          >
            {current.lines.map((line, i) => (
              <motion.div
                key={line.ln}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.025 }}
                className="flex items-center gap-4 rounded px-1.5 py-0.5 hover:bg-white/[0.025]"
              >
                <span className="w-5 select-none text-right text-[#77828C]/50 text-[11px]">
                  {String(line.ln).padStart(2, '0')}
                </span>
                <span className={line.color}>{line.code}</span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Interactive Console Output */}
        <div className="mt-4 pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <Terminal className="h-3.5 w-3.5 text-[#C6FF5E] shrink-0" />
            <span className="text-[#77828C]">$</span>
            <span className={ran ? 'text-[#C6FF5E]' : 'text-[#77828C]'}>
              {ran ? current.output : `execute ${current.filename} — click "Run" to inspect output`}
            </span>
            <span className="inline-block h-3.5 w-1.5 bg-[#C6FF5E] animate-pulse" />
          </div>
          {ran && (
            <span className="font-mono text-[10px] text-[#77828C]">
              completed in {current.execTime}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
