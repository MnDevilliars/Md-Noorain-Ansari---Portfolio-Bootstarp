import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, Trophy, Award } from 'lucide-react';
import { EDUCATION, ACHIEVEMENTS } from '../data/portfolioData';
import SpatialCard from './SpatialCard';
import ScrambleText from './ScrambleText';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../utils/motion';

export default function EducationAndAchievements() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="education" className="py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C6FF5E]">
            06 // CREDENTIALS &amp; MILESTONES
          </span>
          <h2 className="mt-2 font-condensed text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#E9EDF0]">
            <ScrambleText text="Education & Achievements" />
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Education */}
          <div className="lg:col-span-5">
            {EDUCATION.map((edu) => (
              <SpatialCard key={edu.degree} className="p-6 h-full flex flex-col justify-between">
                <div className="relative z-10">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#101417] border border-white/[0.08] text-[#C6FF5E] mb-4">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div className="text-xs font-mono text-[#C6FF5E]">{edu.period}</div>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#E9EDF0]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-medium text-[#C8D3DC] mt-0.5">{edu.institution}</p>
                  <div className="mt-3 inline-block rounded border border-[#C6FF5E]/30 bg-[#C6FF5E]/10 px-3 py-1 text-xs font-mono text-[#C6FF5E]">
                    {edu.score}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#77828C]">
                    {edu.details}
                  </p>
                </div>
              </SpatialCard>
            ))}
          </div>

          {/* Achievements */}
          <div className="lg:col-span-7 grid gap-4">
            {ACHIEVEMENTS.map((item, idx) => (
              <SpatialCard key={item.title} delay={idx * 0.08} className="p-5">
                <div className="relative z-10 flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#101417] border border-white/[0.08] text-[#C6FF5E]">
                    {idx === 0 ? <Trophy className="h-5 w-5" /> : <Award className="h-5 w-5" />}
                  </div>
                  <div>
                    <div className="text-xs font-mono text-[#C6FF5E]">{item.subtitle}</div>
                    <h4 className="font-display text-lg font-bold text-[#E9EDF0] mt-0.5">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm text-[#77828C]">{item.description}</p>
                  </div>
                </div>
              </SpatialCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
