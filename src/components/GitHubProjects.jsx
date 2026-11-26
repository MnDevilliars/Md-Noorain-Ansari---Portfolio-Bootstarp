import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Github, ExternalLink, Star, FolderGit2, Globe } from 'lucide-react';
import { GITHUB_REPOS, PROFILE } from '../data/portfolioData';
import SpatialCard from './SpatialCard';
import ScrambleText from './ScrambleText';
import { ARCHITECTURAL_SPRING, EDITORIAL_EASE, VIEWPORT_CONFIG } from '../utils/motion';

const LANG_COLORS = {
  Java: 'bg-[#C6FF5E]',
  'Java / Spring Boot / Angular': 'bg-[#C6FF5E]',
  JavaScript: 'bg-[#C8D3DC]',
  TypeScript: 'bg-[#3E6B6B]',
  HTML: 'bg-[#77828C]',
};

const FILTERS = ['All', 'Java', 'JavaScript', 'Other'];

export default function GitHubProjects() {
  const [filter, setFilter] = useState('All');
  const reducedMotion = useReducedMotion();

  const visibleRepos =
    filter === 'All'
      ? GITHUB_REPOS
      : GITHUB_REPOS.filter((r) => r.langFilter === filter);

  return (
    <section id="github" className="py-16 sm:py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="mb-8 sm:mb-10 flex flex-wrap items-end justify-between gap-4 sm:gap-6"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C6FF5E]">
              03 // OPEN SOURCE &amp; REPOSITORIES
            </span>
            <h2 className="mt-2 font-condensed text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#E9EDF0]">
              <ScrambleText text="GitHub Repositories" />
            </h2>
            <p className="mt-1.5 max-w-xl text-xs sm:text-sm text-[#9BA6B0]">
              Production &amp; exploratory repositories from{' '}
              <span className="font-mono text-[#E9EDF0]">@MnDevilliars</span> — Java, Spring Boot, Angular, and live Vercel builds.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`relative rounded-lg px-3 py-1.5 sm:px-3.5 sm:py-2 font-mono text-[11px] sm:text-xs transition-colors ${
                    active
                      ? 'text-[#090B0D] font-semibold'
                      : 'bg-[#151A1E]/80 border border-white/[0.08] text-[#9BA6B0] hover:text-[#E9EDF0]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gh-filter"
                      transition={ARCHITECTURAL_SPRING}
                      className="absolute inset-0 rounded-lg bg-[#C6FF5E]"
                    />
                  )}
                  <span className="relative z-10">{f}</span>
                </button>
              );
            })}

            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#101417]/80 px-3 py-1.5 sm:px-3.5 sm:py-2 font-mono text-[11px] sm:text-xs text-[#E9EDF0] hover:border-[#C6FF5E]/50 hover:text-[#C6FF5E] transition"
            >
              <Github className="h-3.5 w-3.5" />
              All Repos
            </a>
          </div>
        </motion.div>

        <div className="grid gap-3.5 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleRepos.map((repo, idx) => (
              <SpatialCard
                key={repo.name}
                delay={idx * 0.04}
                className={`p-4 sm:p-6 flex flex-col justify-between ${
                  repo.featured ? 'border-white/[0.14]' : ''
                }`}
              >
                <div className="relative z-10">
                  {/* Compact inline header for mobile efficiency */}
                  <div className="flex items-start justify-between gap-2.5 mb-2.5 sm:mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#090B0D]/75 border border-white/[0.08] text-[#C6FF5E]">
                        <FolderGit2 className="h-4 w-4" />
                      </div>
                      <h3 className="font-display text-sm sm:text-base font-bold text-[#E9EDF0] leading-snug break-words group-hover:text-[#C6FF5E] transition-colors">
                        {repo.name.replace(/-/g, ' ')}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {repo.featured && (
                        <span className="rounded border border-[#C6FF5E]/30 bg-[#C6FF5E]/10 px-1.5 py-0.5 font-mono text-[9px] uppercase text-[#C6FF5E]">
                          Featured
                        </span>
                      )}
                      {repo.stars > 0 && (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#E9EDF0]">
                          <Star className="h-3 w-3 fill-[#C6FF5E] text-[#C6FF5E]" />
                          {repo.stars}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#9BA6B0] leading-relaxed line-clamp-2 sm:line-clamp-none">
                    {repo.description}
                  </p>
                </div>

                <div className="relative z-10 mt-3.5 sm:mt-5 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono text-[#9BA6B0]">
                    <span
                      className={`h-2 w-2 rounded-full shrink-0 ${
                        LANG_COLORS[repo.language] || 'bg-[#E9EDF0]'
                      }`}
                    />
                    <span className="truncate max-w-[145px]">{repo.language}</span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded bg-[#C6FF5E]/15 border border-[#C6FF5E]/35 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#C6FF5E] hover:bg-[#C6FF5E]/25 transition"
                      >
                        <Globe className="h-3 w-3" />
                        Live
                      </a>
                    )}
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded bg-[#090B0D]/75 border border-white/[0.08] px-2.5 py-1 font-mono text-[11px] text-[#E9EDF0] hover:border-[#C6FF5E]/40 hover:text-[#C6FF5E] transition"
                    >
                      Code
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </SpatialCard>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
