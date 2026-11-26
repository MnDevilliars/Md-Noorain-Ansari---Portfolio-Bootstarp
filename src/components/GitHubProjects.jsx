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
    <section id="github" className="py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="mb-10 flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C6FF5E]">
              03 // OPEN SOURCE &amp; REPOSITORIES
            </span>
            <h2 className="mt-2 font-condensed text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#E9EDF0]">
              <ScrambleText text="GitHub Repositories" />
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#77828C]">
              Production &amp; exploratory repositories from{' '}
              <span className="font-mono text-[#E9EDF0]">@MnDevilliars</span> — Java, Spring Boot, Angular, and live Vercel builds.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`relative rounded-lg px-3.5 py-2 font-mono text-xs transition-colors ${
                    active
                      ? 'text-[#090B0D] font-semibold'
                      : 'bg-[#151A1E] border border-white/[0.08] text-[#77828C] hover:text-[#E9EDF0]'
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
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#101417] px-3.5 py-2 font-mono text-xs text-[#E9EDF0] hover:border-[#C6FF5E]/50 hover:text-[#C6FF5E] transition"
            >
              <Github className="h-3.5 w-3.5" />
              All Repos
            </a>
          </div>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleRepos.map((repo, idx) => (
              <SpatialCard
                key={repo.name}
                delay={idx * 0.04}
                className={`p-6 flex flex-col justify-between ${
                  repo.featured ? 'border-white/[0.12]' : ''
                }`}
              >
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#101417] border border-white/[0.08] text-[#C6FF5E]">
                      <FolderGit2 className="h-4 w-4" />
                    </div>
                    <div className="flex items-center gap-2">
                      {repo.featured && (
                        <span className="rounded border border-[#C6FF5E]/30 bg-[#C6FF5E]/10 px-2 py-0.5 font-mono text-[10px] uppercase text-[#C6FF5E]">
                          Featured
                        </span>
                      )}
                      {repo.stars > 0 && (
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-[#E9EDF0]">
                          <Star className="h-3.5 w-3.5 fill-[#C6FF5E] text-[#C6FF5E]" />
                          {repo.stars}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-bold text-[#E9EDF0] break-words group-hover:text-[#C6FF5E] transition-colors">
                    {repo.name.replace(/-/g, ' ')}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#77828C] leading-relaxed">
                    {repo.description}
                  </p>
                </div>

                <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#77828C]">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        LANG_COLORS[repo.language] || 'bg-[#E9EDF0]'
                      }`}
                    />
                    <span className="truncate max-w-[140px]">{repo.language}</span>
                  </div>

                  <div className="flex items-center gap-2">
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
                      className="inline-flex items-center gap-1 rounded bg-[#101417] border border-white/[0.08] px-2.5 py-1 font-mono text-[11px] text-[#E9EDF0] hover:border-[#C6FF5E]/40 hover:text-[#C6FF5E] transition"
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
