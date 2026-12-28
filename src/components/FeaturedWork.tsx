import React from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Code2,
  ExternalLink,
  Flame,
  Github,
  Image as ImageIcon,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  UtensilsCrossed,
} from 'lucide-react'
import {
  CaseStudy,
  FLAGSHIP_CASES,
  PROFILE,
  ProofMedia,
  REPO_SHOWCASE,
  RepoShowcase,
} from '../data/profile'
import { SpotlightCard } from './SpotlightCard'

interface FeaturedWorkProps {
  onSelectCase: (cs: CaseStudy) => void
  onOpenProof: (items: ProofMedia[], title: string, index?: number) => void
}

const ACCENT_MAP: Record<CaseStudy['accent'], string> = {
  sky: 'bg-sky-500/10 text-sky-700 border-sky-500/25 dark:text-sky-300 dark:border-sky-400/25',
  violet:
    'bg-violet-500/10 text-violet-700 border-violet-500/25 dark:text-violet-300 dark:border-violet-400/25',
  emerald:
    'bg-emerald-500/10 text-emerald-700 border-emerald-500/25 dark:text-emerald-300 dark:border-emerald-400/25',
  amber:
    'bg-amber-500/10 text-amber-800 border-amber-500/30 dark:text-amber-300 dark:border-amber-400/25',
}

const RepoVisualPreview: React.FC<{ theme: RepoShowcase['visualTheme'] }> = ({
  theme,
}) => {
  if (theme === 'burger') {
    return (
      <div className="relative h-36 w-full overflow-hidden rounded-xl border border-paper-200 bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-rose-500/10 p-3.5 dark:border-obsidian-700/80 dark:from-amber-500/15 dark:via-obsidian-800 dark:to-orange-950/30">
        <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 dark:text-neutral-400">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </span>
          <span>burger_js · interactive</span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-md bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:text-amber-300">
              <UtensilsCrossed className="h-3 w-3" />
              Live Order Engine
            </div>
            <div className="flex gap-1.5 pt-1">
              <span className="rounded bg-white/80 px-2 py-1 font-mono text-[10px] text-neutral-700 shadow-sm dark:bg-obsidian-900/90 dark:text-neutral-300">
                +2 Burger
              </span>
              <span className="rounded bg-amber-500 px-2 py-1 font-mono text-[10px] font-semibold text-white">
                640 kcal
              </span>
            </div>
          </div>
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-white/70 dark:bg-obsidian-900/80">
            <Flame className="h-5 w-5 text-amber-500" />
          </div>
        </div>
      </div>
    )
  }

  if (theme === 'clerksy') {
    return (
      <div className="relative h-36 w-full overflow-hidden rounded-xl border border-paper-200 bg-gradient-to-br from-emerald-800/15 via-green-700/10 to-teal-600/10 p-3.5 dark:border-obsidian-700/80 dark:from-emerald-900/35 dark:via-obsidian-800 dark:to-teal-950/30">
        <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 dark:text-neutral-400">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </span>
          <span>clerksy · hr landing</span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 dark:text-emerald-300">
              <Building2 className="h-3 w-3" />
              People Ops UI
            </div>
            <div className="flex gap-1.5 pt-1">
              <span className="rounded bg-white/80 px-2 py-1 font-mono text-[10px] text-neutral-700 shadow-sm dark:bg-obsidian-900/90 dark:text-neutral-300">
                Responsive
              </span>
              <span className="rounded bg-emerald-600 px-2 py-1 font-mono text-[10px] font-semibold text-white">
                JS Interactive
              </span>
            </div>
          </div>
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-white/70 dark:bg-obsidian-900/80">
            <Building2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-36 w-full overflow-hidden rounded-xl border border-paper-200 bg-gradient-to-br from-teal-600/15 via-cyan-600/10 to-rose-500/10 p-3.5 dark:border-obsidian-700/80 dark:from-teal-900/35 dark:via-obsidian-800 dark:to-rose-950/30">
      <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 dark:text-neutral-400">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        </span>
        <span>myteam · multi-page</span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {['Home', 'About', 'Contact'].map((page, idx) => (
          <div
            key={page}
            className={`rounded-lg border p-2 text-[10px] font-medium ${
              idx === 0
                ? 'border-teal-400/40 bg-teal-500/20 text-teal-900 dark:text-teal-200'
                : 'border-paper-300/60 bg-white/60 text-neutral-600 dark:border-obsidian-700 dark:bg-obsidian-900/70 dark:text-neutral-400'
            }`}
          >
            <Users className="mb-1.5 h-3.5 w-3.5" />
            {page}
          </div>
        ))}
      </div>
    </div>
  )
}

export const FeaturedWork: React.FC<FeaturedWorkProps> = ({
  onSelectCase,
  onOpenProof,
}) => {
  return (
    <section id="work" className="scroll-mt-24 py-10 sm:py-14">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400">
            01 — Selected Work & Leadership
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-3xl">
            Flagship Impact &{' '}
            <span className="font-serif font-normal italic text-neutral-600 dark:text-neutral-300">
              Shipped Code
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm text-neutral-600 dark:text-neutral-400">
          Production engineering, commercial CIS sales, regional AI victories,
          national tournament operations, and interactive front-end builds.
        </p>
      </div>

      {/* Flagship Case Studies Grid (Symmetric 2x2) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {FLAGSHIP_CASES.map((cs, idx) => (
          <motion.div
            key={cs.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            className="lg:col-span-6"
          >
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="flex h-full flex-col justify-between gap-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${ACCENT_MAP[cs.accent]}`}
                    >
                      {cs.id === 'it-live-academy' ? (
                        <Code2 className="h-3.5 w-3.5" />
                      ) : cs.id === 'smarter-outsourcing' ? (
                        <Briefcase className="h-3.5 w-3.5" />
                      ) : cs.id === 'ustoz-ai' ? (
                        <Sparkles className="h-3.5 w-3.5" />
                      ) : (
                        <Trophy className="h-3.5 w-3.5" />
                      )}
                      {cs.badge}
                    </span>
                    <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                      {cs.period}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-4">
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-2xl">
                        {cs.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-neutral-500 dark:text-neutral-400">
                        {cs.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                        {cs.summary}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      {cs.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-paper-200 bg-paper-50/90 p-3 dark:border-obsidian-700/80 dark:bg-obsidian-800/60"
                        >
                          <div className="text-sm font-bold text-neutral-950 dark:text-white sm:text-base">
                            {m.value}
                          </div>
                          <div className="mt-0.5 text-[11px] leading-tight text-neutral-500 dark:text-neutral-400">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Inline Proof Thumbnail Strip OR Official Verification Note */}
                    {cs.proof && cs.proof.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => onOpenProof(cs.proof!, cs.title, 0)}
                        className="group/proof flex items-center gap-3 rounded-xl border border-paper-200 bg-paper-50/70 p-2 text-left transition-colors hover:border-neutral-400 dark:border-obsidian-700/80 dark:bg-obsidian-800/40 dark:hover:border-neutral-500"
                      >
                        <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border border-paper-300 bg-white dark:border-obsidian-700 dark:bg-obsidian-950">
                          <img
                            src={cs.proof[0].src}
                            alt={cs.proof[0].caption}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover/proof:scale-105"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                            <ImageIcon className="h-3.5 w-3.5 text-emerald-500" />
                            <span>
                              {cs.proof.length > 1
                                ? `Inspect ${cs.proof.length} Verified Documents`
                                : 'Inspect Verified Document & Photos'}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-[11px] text-neutral-500 dark:text-neutral-400">
                            {cs.proof[0].caption}
                          </p>
                        </div>
                        <ArrowUpRight className="mr-1 h-4 w-4 shrink-0 text-neutral-400 transition-transform group-hover/proof:translate-x-0.5 group-hover/proof:-translate-y-0.5 group-hover/proof:text-sky-500" />
                      </button>
                    ) : cs.verificationNote ? (
                      <div className="flex items-center gap-2.5 rounded-xl border border-paper-200 bg-paper-50/70 px-3 py-2.5 text-xs text-neutral-600 dark:border-obsidian-700/80 dark:bg-obsidian-800/40 dark:text-neutral-300">
                        <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{cs.verificationNote}</span>
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-paper-200 pt-4 dark:border-obsidian-700/80">
                  <div className="flex flex-wrap gap-1.5">
                    {cs.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-paper-200/75 px-2 py-0.5 font-mono text-[11px] text-neutral-700 dark:bg-obsidian-800 dark:text-neutral-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    {cs.liveUrl && (
                      <a
                        href={cs.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-paper-300 bg-paper-50 px-3 py-1.5 text-xs font-semibold text-neutral-800 transition-colors hover:border-neutral-500 hover:bg-white dark:border-obsidian-700 dark:bg-obsidian-800 dark:text-neutral-200 dark:hover:border-neutral-500"
                      >
                        <span>{cs.liveLabel || 'Live Link'}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectCase(cs)}
                      className="inline-flex items-center gap-1 rounded-lg bg-neutral-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-neutral-700 dark:bg-white dark:text-obsidian-950 dark:hover:bg-neutral-200"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      {/* Early Interest Prototypes & Front-End Archive */}
      <div className="mt-8">
        <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
              <Code2 className="h-4 w-4 text-sky-500" />
              <span>Early Interest Prototypes &amp; Code Archive (2023–2025)</span>
            </h3>
            <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
              Early interest prototypes built independently between 2023 and 2025
              while learning how web interfaces work. Kept as an open archive of
              the hands-on experiments that led to formal training, mentoring
              50+ students, and production web work.
            </p>
          </div>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-neutral-600 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
          >
            <span>View all 38 early prototypes on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {REPO_SHOWCASE.map((repo, idx) => (
            <motion.div
              key={repo.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
            >
              <SpotlightCard className="h-full p-5">
                <div className="flex h-full flex-col justify-between gap-4">
                  <div>
                    <RepoVisualPreview theme={repo.visualTheme} />
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <h4 className="text-base font-bold text-neutral-950 dark:text-white">
                        {repo.name}
                      </h4>
                      <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                        {repo.year}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-sky-700 dark:text-sky-400">
                      {repo.tagline}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {repo.description}
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-paper-200 pt-3 dark:border-obsidian-700/80">
                    <div className="flex flex-wrap gap-1.5">
                      {repo.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-paper-200/75 px-2 py-0.5 font-mono text-[10px] text-neutral-700 dark:bg-obsidian-800 dark:text-neutral-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={repo.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-neutral-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-obsidian-950 dark:hover:bg-neutral-200"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={repo.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-paper-300 bg-paper-50 px-3 py-1.5 text-xs font-semibold text-neutral-700 transition-colors hover:border-neutral-500 hover:text-neutral-950 dark:border-obsidian-700 dark:bg-obsidian-800 dark:text-neutral-200 dark:hover:border-neutral-500"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
