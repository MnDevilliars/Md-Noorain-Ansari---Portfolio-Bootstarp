import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, TrendingUp, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import SpatialCard from './SpatialCard';
import ScrambleText from './ScrambleText';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../utils/motion';

export default function Experience() {
  const timelineRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C6FF5E]">
            02 // WORK EXPERIENCE
          </span>
          <h2 className="mt-2 font-condensed text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#E9EDF0]">
            <ScrambleText text="Production Engineering Records" />
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#77828C]">
            Delivering measurable performance and scalable Angular, RxJS, and RESTful API architecture in Agile teams.
          </p>
        </motion.div>

        <div ref={timelineRef} className="space-y-8">
          {EXPERIENCE.map((exp) => (
            <div key={exp.company} className="relative pl-6 sm:pl-9">
              {/* Static track + scroll-driven Electric Lime progression */}
              <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-white/[0.08]" />
              <motion.div
                style={reducedMotion ? undefined : { scaleY: lineScale }}
                className="absolute left-0 top-2 bottom-2 w-[2px] origin-top bg-[#C6FF5E]"
              />

              {/* Active timeline node */}
              <span className="absolute -left-[5px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-[#C6FF5E] shadow-[0_0_12px_rgba(198,255,94,0.8)]" />

              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#E9EDF0] flex items-center gap-2.5">
                    <Briefcase className="h-5 w-5 text-[#C6FF5E]" />
                    {exp.role}
                  </h3>
                  <p className="font-mono text-sm text-[#77828C] mt-1">{exp.company}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[#E9EDF0]">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#151A1E] px-3 py-1">
                    <Calendar className="h-3.5 w-3.5 text-[#C6FF5E]" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#151A1E] px-3 py-1">
                    <MapPin className="h-3.5 w-3.5 text-[#77828C]" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {exp.projects.map((proj, idx) => (
                  <SpatialCard key={proj.name} delay={idx * 0.1} className="p-6">
                    <div className="relative z-10">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                        <div>
                          <div className="font-mono text-[10px] text-[#77828C] mb-1">
                            RECORD // 0{idx + 1}
                          </div>
                          <h4 className="font-display text-lg font-bold text-[#E9EDF0]">
                            {proj.name}
                          </h4>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded border border-[#C6FF5E]/30 bg-[#C6FF5E]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#C6FF5E]">
                          <TrendingUp className="h-3 w-3" />
                          {proj.impact}
                        </span>
                      </div>

                      <ul className="space-y-2.5 text-sm text-[#77828C] mb-5">
                        {proj.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <CheckCircle2 className="h-4 w-4 text-[#C6FF5E] shrink-0 mt-0.5" />
                            <span className="text-[#E9EDF0]/85">{b}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.08]">
                        {proj.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded bg-[#090B0D] px-2.5 py-1 text-[11px] font-mono text-[#77828C] border border-white/[0.06] group-hover:text-[#E9EDF0] transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpatialCard>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
