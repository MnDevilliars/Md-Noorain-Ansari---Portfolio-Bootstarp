import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ExternalLink, Github, Youtube, PlayCircle, ArrowUpRight } from 'lucide-react';
import { PROJECTS, VIDEOS } from '../data/portfolioData';
import SpatialCard from './SpatialCard';
import ScrambleText from './ScrambleText';
import { ARCHITECTURAL_SPRING, EDITORIAL_EASE, VIEWPORT_CONFIG } from '../utils/motion';

export default function Projects() {
  const [activeId, setActiveId] = useState(PROJECTS[0].id);
  const reducedMotion = useReducedMotion();

  const activeCase = PROJECTS.find((p) => p.id === activeId) || PROJECTS[0];

  return (
    <section id="projects" className="py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C6FF5E]">
            04 // CASE STUDIES &amp; LECTURES
          </span>
          <h2 className="mt-2 font-condensed text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#E9EDF0]">
            <ScrambleText text="Engineering Case Studies" />
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#77828C]">
            Architectural breakdowns across enterprise booking systems, reactive analytics, and full-stack ed-tech.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-3">
            {PROJECTS.map((project, idx) => {
              const isSelected = activeId === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveId(project.id)}
                  className={`relative text-left rounded-xl p-5 border transition-colors ${
                    isSelected
                      ? 'bg-[#1B2227] border-[#C6FF5E]/40'
                      : 'bg-[#151A1E]/80 border-white/[0.08] hover:border-white/20'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="case-indicator"
                      transition={ARCHITECTURAL_SPRING}
                      className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r bg-[#C6FF5E]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#C6FF5E]">
                      0{idx + 1} // {project.badge}
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform ${
                        isSelected ? 'text-[#C6FF5E] translate-x-0.5 -translate-y-0.5' : 'text-[#77828C]'
                      }`}
                    />
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#E9EDF0]">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-[#77828C]">
                    {project.highlight}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <SpatialCard className="h-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCase.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                  className="relative z-10 flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="relative h-56 overflow-hidden bg-[#101417]">
                      <img
                        src={activeCase.image}
                        alt={activeCase.title}
                        className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#151A1E] via-[#151A1E]/40 to-transparent" />
                      <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded bg-[#090B0D]/90 border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase text-[#C6FF5E]">
                          {activeCase.badge}
                        </span>
                        <span className="font-mono text-xs text-[#E9EDF0]">
                          {activeCase.highlight}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 space-y-4">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#E9EDF0]">
                        {activeCase.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#77828C]">
                        {activeCase.description}
                      </p>
                      <ul className="space-y-2 text-xs sm:text-sm text-[#E9EDF0]/90">
                        {activeCase.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C6FF5E] shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {activeCase.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-[#090B0D] border border-white/[0.06] px-2.5 py-1 text-[11px] font-mono text-[#77828C]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {activeCase.links && (
                      <div className="flex items-center gap-3">
                        {activeCase.links.github && (
                          <a
                            href={activeCase.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C6FF5E] hover:underline"
                          >
                            <Github className="h-3.5 w-3.5" />
                            Repo
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                        {activeCase.links.youtube && (
                          <a
                            href={activeCase.links.youtube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#E9EDF0] hover:text-[#C6FF5E]"
                          >
                            <Youtube className="h-3.5 w-3.5 text-[#C6FF5E]" />
                            Channel
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpatialCard>
          </div>
        </div>

        <div className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#E9EDF0]">
                Ganit-Kaksha Teaching &amp; Video Lectures
              </h3>
              <p className="text-sm text-[#77828C]">
                Educational content powering my 4,500+ subscriber YouTube community
              </p>
            </div>
            <a
              href="https://youtube.com/@ganitkaksha-mdnoorainansar7725?si=xt0nxdrUMJqr0UKf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#151A1E] px-4 py-2 font-mono text-xs text-[#E9EDF0] hover:border-[#C6FF5E]/50 hover:text-[#C6FF5E] transition"
            >
              <Youtube className="h-4 w-4 text-[#C6FF5E]" />
              Visit Channel
            </a>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {VIDEOS.map((video, idx) => (
              <motion.a
                key={video.title}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ delay: idx * 0.08, duration: 0.5, ease: EDITORIAL_EASE }}
                className="group arch-plate overflow-hidden rounded-xl transition-all hover:border-white/20 hover:-translate-y-1"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={video.image}
                    alt={video.title}
                    className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-[#090B0D]/45 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlayCircle className="h-11 w-11 text-[#C6FF5E]" />
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#C6FF5E]">
                    {video.date}
                  </span>
                  <h4 className="mt-1 font-display text-base font-bold text-[#E9EDF0] group-hover:text-[#C6FF5E] transition-colors">
                    {video.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-[#77828C] line-clamp-2">
                    {video.description}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
