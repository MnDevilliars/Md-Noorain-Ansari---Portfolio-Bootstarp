import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Cpu,
  Layers,
  Database,
  GitBranch,
  Terminal,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import ScrambleText from './ScrambleText';
import { ARCHITECTURAL_SPRING, EDITORIAL_EASE, VIEWPORT_CONFIG } from '../utils/motion';

const ARCHITECTURE_LAYERS = [
  {
    id: 'frontend',
    index: '01',
    title: 'Client & Mobile Layer',
    subtitle: 'UI Engineering & Reactive State',
    nodeId: 'CLIENT_EDGE',
    icon: Layers,
    skills: [
      'React.js',
      'Angular 7–15',
      'TypeScript',
      'RxJS',
      'Flutter & Dart',
      'Tailwind CSS',
      'JavaScript (ES6+)',
      'HTML5 & CSS3',
    ],
    spec: {
      file: 'client.config.ts',
      highlight: '40% faster booking flow & 35% fewer API calls',
      points: [
        'Angular 15 with OnPush change detection, Lazy Loading & 20+ reusable components (MTIME)',
        'RxJS reactive state management & query-driven chart dashboards (HomeStay)',
        'React.js web app + cross-platform Flutter Android app (Ganit-Kaksha)',
      ],
    },
  },
  {
    id: 'backend',
    index: '02',
    title: 'Java, Spring Boot & API Layer',
    subtitle: 'Business Logic, Auth & Microservices',
    nodeId: 'CORE_ENGINE',
    icon: Cpu,
    skills: [
      'Core Java',
      'Spring Boot',
      'OOP & SOLID',
      'RESTful APIs',
      'Node.js & Express',
      'Auth & RBAC',
      'Python',
    ],
    spec: {
      file: 'BackendApplication.java',
      highlight: 'SOLID OOP Architecture & Role-Based Security',
      points: [
        'Enterprise Java + Spring Boot modular architecture (Nexora Business Management)',
        'Role-Based Access Control (Admin, Teacher, Student) with modular RESTful APIs',
        'Unit & integration tested Express.js / Node.js backend services',
      ],
    },
  },
  {
    id: 'data',
    index: '03',
    title: 'Persistence & AI Layer',
    subtitle: 'Databases, Storage & Smart Grading',
    nodeId: 'DATA_AI',
    icon: Database,
    skills: ['SQL & DBMS', 'MongoDB', 'Appwrite (NoSQL)', 'AI Answer Evaluation'],
    spec: {
      file: 'schema.pipeline.sql',
      highlight: 'AI Short-Answer Grading & Progress Analytics',
      points: [
        'Relational SQL & DBMS modeling for structured enterprise & hotel systems',
        'MongoDB schemas storing test sessions, notes & student analytics',
        'AI-based evaluation pipeline to grade subjective short-answer responses',
      ],
    },
  },
  {
    id: 'devops',
    index: '04',
    title: 'Core CS, DSA & Cloud',
    subtitle: 'Algorithms, Tooling & Deployment',
    nodeId: 'INFRA_CS',
    icon: GitBranch,
    skills: [
      'DSA (200+ Problems)',
      'OS Fundamentals',
      'Git, GitHub & GitLab',
      'Vercel & Render',
      'IntelliJ & VS Code',
      'Agile / Scrum',
    ],
    spec: {
      file: 'deploy.vercel.json',
      highlight: '200+ LeetCode / GfG & CI/CD Production Shipping',
      points: [
        '200+ Data Structures & Algorithms problems solved on LeetCode & GeeksforGeeks',
        'Production deployments across Vercel (frontend) & Render (backend APIs)',
        'Agile/Scrum delivery in fast-moving 3-person engineering teams',
      ],
    },
  },
];

export default function Skills() {
  const [activeLayerId, setActiveLayerId] = useState('backend');
  const [activeSkill, setActiveSkill] = useState('Spring Boot');
  const reducedMotion = useReducedMotion();

  const currentLayer =
    ARCHITECTURE_LAYERS.find((l) => l.id === activeLayerId) || ARCHITECTURE_LAYERS[0];

  return (
    <section id="skills" className="py-24 px-4">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="mb-12 flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C6FF5E]">
              04 // SYSTEM ARCHITECTURE &amp; STACK
            </span>
            <h2 className="mt-2 font-condensed text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#E9EDF0]">
              <ScrambleText text="Engineering Stack Blueprint" />
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#77828C]">
              Interactive 4-tier architecture visualization — inspect how layers communicate from client state down to persistence and cloud delivery.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#151A1E] px-3.5 py-1.5 font-mono text-[11px] text-[#77828C]">
            <span className="h-2 w-2 rounded-full bg-[#C6FF5E] animate-pulse" />
            <span>ACTIVE NODE:</span>
            <span className="text-[#E9EDF0]">{currentLayer.nodeId}</span>
          </div>
        </motion.div>

        {/* Architecture Grid */}
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Left: Connected 4-Layer Architecture Diagram */}
          <div className="lg:col-span-7 min-w-0 relative">
            {ARCHITECTURE_LAYERS.map((layer, idx) => {
              const isActive = layer.id === activeLayerId;
              const Icon = layer.icon;
              return (
                <div key={layer.id} className="relative">
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ delay: idx * 0.07, duration: 0.5, ease: EDITORIAL_EASE }}
                    onMouseEnter={() => {
                      setActiveLayerId(layer.id);
                      if (!layer.skills.includes(activeSkill)) {
                        setActiveSkill(layer.skills[0]);
                      }
                    }}
                    onClick={() => {
                      setActiveLayerId(layer.id);
                      setActiveSkill(layer.skills[0]);
                    }}
                    className={`relative cursor-pointer rounded-xl p-5 transition-all duration-300 border ${
                      isActive
                        ? 'arch-plate-elevated border-[#C6FF5E]/45'
                        : 'arch-plate border-white/[0.08] hover:border-white/20'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="layer-bar"
                        transition={ARCHITECTURAL_SPRING}
                        className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r bg-[#C6FF5E]"
                      />
                    )}

                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-3.5">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#C6FF5E]">{layer.index}</span>
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#101417] border border-white/[0.08] text-[#E9EDF0]">
                          <Icon className="h-4 w-4 text-[#C6FF5E]" />
                        </div>
                        <div>
                          <h3 className="font-display text-base font-bold text-[#E9EDF0]">
                            {layer.title}
                          </h3>
                          <p className="text-[11px] font-mono text-[#77828C]">
                            {layer.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="hidden sm:inline font-mono text-[10px] text-[#77828C]">
                          {layer.nodeId}
                        </span>
                        <ArrowRight
                          className={`h-4 w-4 transition-transform duration-300 ${
                            isActive ? 'text-[#C6FF5E] translate-x-1' : 'text-[#77828C]'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Skill Chips */}
                    <div className="relative z-10 flex flex-wrap gap-1.5">
                      {layer.skills.map((skill) => {
                        const isSkillSel = activeSkill === skill;
                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveLayerId(layer.id);
                              setActiveSkill(skill);
                            }}
                            className={`rounded border px-2.5 py-1 font-mono text-[11px] transition-all ${
                              isSkillSel
                                ? 'bg-[#C6FF5E] text-[#090B0D] font-semibold border-[#C6FF5E]'
                                : 'border-white/[0.08] bg-[#090B0D]/80 text-[#77828C] hover:border-white/25 hover:text-[#E9EDF0]'
                            }`}
                          >
                            {skill}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>

                  {/* Animated SVG Data-Flow Bus between Architecture Nodes */}
                  {idx < ARCHITECTURE_LAYERS.length - 1 && (
                    <div className="ml-8 h-5 w-10 relative flex items-center justify-start">
                      <svg width="24" height="20" viewBox="0 0 24 20" className="overflow-visible">
                        <line
                          x1="12"
                          y1="0"
                          x2="12"
                          y2="20"
                          stroke="rgba(255,255,255,0.12)"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                        />
                        {!reducedMotion && (
                          <motion.circle
                            cx="12"
                            r="2.5"
                            fill="#C6FF5E"
                            animate={{ cy: [0, 20] }}
                            transition={{
                              duration: 1.2,
                              repeat: Infinity,
                              ease: 'linear',
                              delay: idx * 0.35,
                            }}
                          />
                        )}
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Live Engineering Spec Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentLayer.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                className="rounded-xl arch-plate-elevated overflow-hidden"
              >
                {/* IDE Header */}
                <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#101417] px-4 py-3">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#E9EDF0]">
                    <Terminal className="h-3.5 w-3.5 text-[#C6FF5E]" />
                    <span>{currentLayer.spec.file}</span>
                  </div>
                  <span className="rounded bg-[#090B0D] border border-white/[0.08] px-2 py-0.5 font-mono text-[10px] text-[#C6FF5E]">
                    LAYER {currentLayer.index}
                  </span>
                </div>

                {/* Spec Body */}
                <div className="p-6 space-y-5">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#77828C] mb-1">
                      ACTIVE TECHNOLOGY
                    </div>
                    <div className="font-condensed text-3xl font-bold uppercase text-[#E9EDF0]">
                      {activeSkill}
                    </div>
                    <div className="mt-2 inline-block rounded border border-[#C6FF5E]/30 bg-[#C6FF5E]/10 px-3 py-1 text-xs font-mono text-[#C6FF5E]">
                      {currentLayer.spec.highlight}
                    </div>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-white/[0.08]">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#77828C]">
                      Production Implementation
                    </div>
                    {currentLayer.spec.points.map((pt, i) => (
                      <motion.div
                        key={pt}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E9EDF0]/85 leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#C6FF5E] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="rounded-lg bg-[#090B0D] border border-white/[0.08] p-3.5 font-mono text-[11px] text-[#77828C]">
                    <span className="text-[#C8D3DC]">export const</span>{' '}
                    <span className="text-[#E9EDF0]">architectureLayer</span> ={' '}
                    <span className="text-[#C6FF5E]">&quot;{currentLayer.nodeId}&quot;</span>;
                    <br />
                    <span className="text-[#C8D3DC]">export const</span>{' '}
                    <span className="text-[#E9EDF0]">activeModule</span> ={' '}
                    <span className="text-[#C6FF5E]">&quot;{activeSkill}&quot;</span>;
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
