import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  Download,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Images,
  Play,
  ShieldCheck,
  Terminal,
  ZoomIn,
} from 'lucide-react'
import {
  ACADEMIC_INTERESTS,
  DOSSIER_ITEMS,
  DossierCategory,
  LANGUAGES,
  PROFILE,
  ProofMedia,
  QUICK_FACTS,
  TECH_STACK,
} from '../data/profile'
import { SpotlightCard } from './SpotlightCard'
import { renderTextWithLinks } from '../utils/linkify'

interface ExecutiveDossierProps {
  onOpenProof: (items: ProofMedia[], title: string, index?: number) => void
}

const TABS: { id: DossierCategory; label: string }[] = [
  { id: 'all', label: 'All Records' },
  { id: 'work-tech', label: 'Work & Tech' },
  { id: 'leadership-debate', label: 'Leadership & Debate' },
  { id: 'academics-honors', label: 'Academics & Honors' },
  { id: 'service-sport', label: 'Sport & Service' },
]

export const ExecutiveDossier: React.FC<ExecutiveDossierProps> = ({
  onOpenProof,
}) => {
  const [activeTab, setActiveTab] = useState<DossierCategory>('all')

  const filtered =
    activeTab === 'all'
      ? DOSSIER_ITEMS
      : DOSSIER_ITEMS.filter((item) => item.category === activeTab)

  return (
    <section id="dossier" className="scroll-mt-24 py-10 sm:py-14">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400">
            02 — Executive Dossier & Curriculum Vitae
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-3xl">
            Verified Track Record &{' '}
            <span className="font-serif font-normal italic text-neutral-600 dark:text-neutral-300">
              Credentials
            </span>
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex max-w-full shrink-0 items-center gap-1 overflow-x-auto whitespace-nowrap rounded-2xl border border-paper-300 bg-white/80 p-1.5 dark:border-obsidian-700 dark:bg-obsidian-900/90">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative shrink-0 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3 ${
                  isActive
                    ? 'text-white dark:text-obsidian-950'
                    : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dossier-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-neutral-900 dark:bg-white"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Main Filterable Timeline (8 cols) */}
        <div className="space-y-3.5 lg:col-span-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22 }}
              >
                <SpotlightCard className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-paper-300 bg-paper-50 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-700 dark:border-obsidian-700 dark:bg-obsidian-800 dark:text-sky-300">
                      {item.category === 'work-tech' ? (
                        <Briefcase className="h-3 w-3" />
                      ) : item.category === 'academics-honors' ? (
                        <BookOpen className="h-3 w-3" />
                      ) : (
                        <Award className="h-3 w-3" />
                      )}
                      {item.badge}
                    </span>
                    <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-neutral-950 dark:text-white sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-neutral-600 dark:text-neutral-400">
                    {item.organization}
                    {item.location ? ` · ${item.location}` : ''}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {renderTextWithLinks(item.summary)}
                  </p>

                  <ul className="mt-3 space-y-1.5">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span>{renderTextWithLinks(h)}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Inline Supporting Proof Thumbnails (Direct on Source Card) */}
                  {item.proof && item.proof.length > 0 ? (
                    item.proof.some((p) => p.group) ? (
                      <div className="mt-4 space-y-3.5">
                        {/* 1. Official Document(s) */}
                        {item.proof
                          .map((doc, idx) => ({ doc, idx }))
                          .filter(({ doc }) => doc.group === 'document')
                          .map(({ doc, idx }) => (
                            <button
                              key={doc.src}
                              type="button"
                              onClick={() => onOpenProof(item.proof!, item.title, idx)}
                              className="group/doc relative flex w-full min-w-0 items-center gap-3 overflow-hidden rounded-xl border border-paper-200 bg-paper-50/80 p-2 text-left transition-all hover:border-sky-500/50 dark:border-obsidian-700/80 dark:bg-obsidian-800/45 dark:hover:border-sky-400/50"
                            >
                              <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border border-paper-300 bg-white dark:border-obsidian-700 dark:bg-obsidian-950">
                                <img
                                  src={doc.src}
                                  alt={doc.caption}
                                  loading="lazy"
                                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover/doc:scale-105"
                                />
                                <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover/doc:bg-black/35">
                                  <ZoomIn className="h-4 w-4 text-white opacity-0 transition-opacity group-hover/doc:opacity-100" />
                                </span>
                              </div>
                              <div className="min-w-0 flex-1 pr-1">
                                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                                  <ShieldCheck className="h-3 w-3" />
                                  {doc.label || 'Official Document · Click to zoom'}
                                </span>
                                <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-neutral-600 dark:text-neutral-300">
                                  {doc.sublabel || doc.caption}
                                </p>
                              </div>
                            </button>
                          ))}

                        {/* 2. Faculty & Teachers with Subject Mini-Descriptions */}
                        {item.proof.some((p) => p.group === 'faculty') && (
                          <div>
                            <div className="mb-2 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                              <GraduationCap className="h-3.5 w-3.5 text-sky-500" />
                              <span>Program Teachers &amp; Mentors</span>
                            </div>
                            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                              {item.proof
                                .map((doc, idx) => ({ doc, idx }))
                                .filter(({ doc }) => doc.group === 'faculty')
                                .map(({ doc, idx }) => (
                                  <button
                                    key={doc.src}
                                    type="button"
                                    onClick={() => onOpenProof(item.proof!, item.title, idx)}
                                    className="group/fac flex flex-col overflow-hidden rounded-xl border border-paper-200 bg-paper-50/80 text-left transition-all hover:border-sky-500/50 dark:border-obsidian-700/80 dark:bg-obsidian-800/45 dark:hover:border-sky-400/50"
                                  >
                                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian-950">
                                      <img
                                        src={doc.src}
                                        alt={doc.caption}
                                        loading="lazy"
                                        style={
                                          doc.objectPosition
                                            ? { objectPosition: doc.objectPosition }
                                            : undefined
                                        }
                                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover/fac:scale-105"
                                      />
                                      <span className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-md bg-black/60 text-white opacity-0 backdrop-blur transition-opacity group-hover/fac:opacity-100">
                                        <ZoomIn className="h-3.5 w-3.5" />
                                      </span>
                                    </div>
                                    <div className="p-2.5">
                                      <p className="truncate text-xs font-bold text-neutral-900 dark:text-white">
                                        {doc.label}
                                      </p>
                                      <p className="mt-0.5 truncate font-mono text-[10px] font-medium text-sky-700 dark:text-sky-400">
                                        {doc.sublabel}
                                      </p>
                                    </div>
                                  </button>
                                ))}
                            </div>
                          </div>
                        )}

                        {/* 3. Cohort & Camp Group Photos */}
                        {item.proof.some((p) => p.group === 'gallery') && (
                          <div>
                            <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                              <span className="inline-flex items-center gap-1.5">
                                <Images className="h-3.5 w-3.5 text-emerald-500" />
                                <span>
                                  Cohort &amp; Camp Photos (
                                  {item.proof.filter((p) => p.group === 'gallery').length})
                                </span>
                              </span>
                              <span className="text-[10px] font-normal normal-case text-neutral-400 dark:text-neutral-500">
                                Click any photo to browse gallery
                              </span>
                            </div>
                            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-7">
                              {item.proof
                                .map((doc, idx) => ({ doc, idx }))
                                .filter(({ doc }) => doc.group === 'gallery')
                                .map(({ doc, idx }) => (
                                  <button
                                    key={doc.src}
                                    type="button"
                                    onClick={() => onOpenProof(item.proof!, item.title, idx)}
                                    title={doc.caption}
                                    className="group/gal relative aspect-square overflow-hidden rounded-lg border border-paper-300 bg-obsidian-950 transition-all hover:border-sky-500/70 dark:border-obsidian-700"
                                  >
                                    <img
                                      src={doc.src}
                                      alt={doc.caption}
                                      loading="lazy"
                                      className="h-full w-full object-cover transition-transform duration-300 group-hover/gal:scale-110"
                                    />
                                    <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover/gal:bg-black/35">
                                      <ZoomIn className="h-3.5 w-3.5 text-white opacity-0 transition-opacity group-hover/gal:opacity-100" />
                                    </span>
                                  </button>
                                ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div
                        className={`mt-4 grid gap-2.5 ${
                          item.proof.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                        }`}
                      >
                        {item.proof.map((doc, idx) => (
                          <button
                            key={doc.src}
                            type="button"
                            onClick={() => onOpenProof(item.proof!, item.title, idx)}
                            className="group/doc relative flex w-full min-w-0 items-center gap-3 overflow-hidden rounded-xl border border-paper-200 bg-paper-50/80 p-2 text-left transition-all hover:border-sky-500/50 dark:border-obsidian-700/80 dark:bg-obsidian-800/45 dark:hover:border-sky-400/50"
                          >
                            <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border border-paper-300 bg-black dark:border-obsidian-700 dark:bg-obsidian-950">
                              {doc.type === 'video' ? (
                                <video
                                  src={`${doc.src}#t=0.1`}
                                  muted
                                  playsInline
                                  preload="metadata"
                                  className="h-full w-full object-cover transition-transform duration-300 group-hover/doc:scale-105"
                                />
                              ) : (
                                <img
                                  src={doc.src}
                                  alt={doc.caption}
                                  loading="lazy"
                                  className="h-full w-full object-cover transition-transform duration-300 group-hover/doc:scale-105"
                                />
                              )}
                              {doc.type === 'video' ? (
                                <span className="absolute inset-0 flex items-center justify-center bg-black/45 transition-colors group-hover/doc:bg-black/55">
                                  <Play className="ml-0.5 h-5 w-5 fill-current text-white drop-shadow" />
                                </span>
                              ) : (
                                <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover/doc:bg-black/35">
                                  <ZoomIn className="h-4 w-4 text-white opacity-0 transition-opacity group-hover/doc:opacity-100" />
                                </span>
                              )}
                            </div>
                            <div className="min-w-0 flex-1 pr-1">
                              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                                <ShieldCheck className="h-3 w-3" />
                                {doc.type === 'video'
                                  ? 'Verified Video · Click to watch'
                                  : 'Verified Proof · Click to zoom'}
                              </span>
                              <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-neutral-600 dark:text-neutral-300">
                                {doc.caption}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )
                  ) : item.verificationNote ? (
                    <div className="mt-4 flex items-center gap-2 rounded-xl border border-paper-200/90 bg-paper-50/70 px-3 py-2 text-[11px] text-neutral-600 dark:border-obsidian-700/70 dark:bg-obsidian-800/35 dark:text-neutral-400">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{item.verificationNote}</span>
                    </div>
                  ) : null}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-paper-200/75 px-2 py-0.5 font-mono text-[11px] text-neutral-700 dark:bg-obsidian-800 dark:text-neutral-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Sticky Admissions & Recruiter Quick Facts Sidebar (4 cols) */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="space-y-4 lg:sticky lg:top-24">
            {/* Quick Facts Card */}
            <SpotlightCard className="p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>Candidate Snapshot</span>
              </div>
              <dl className="mt-4 space-y-3 divide-y divide-paper-200 dark:divide-obsidian-800">
                {QUICK_FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-2 pt-3 text-xs first:pt-0"
                  >
                    <dt className="text-neutral-500 dark:text-neutral-400">
                      {fact.label}
                    </dt>
                    <dd className="text-right font-semibold text-neutral-900 dark:text-neutral-100">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </SpotlightCard>

            {/* Languages Card */}
            <SpotlightCard className="p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
                <Globe className="h-4 w-4 text-sky-500" />
                <span>Languages</span>
              </div>
              <div className="mt-3.5 space-y-2">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex items-center justify-between rounded-xl border border-paper-200 bg-paper-50 px-3 py-2 text-xs dark:border-obsidian-700/80 dark:bg-obsidian-800/60"
                  >
                    <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                      {lang.name}
                    </span>
                    <span className="font-mono text-[11px] text-neutral-600 dark:text-neutral-400">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            {/* Core Stack Card */}
            <SpotlightCard className="p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
                <Terminal className="h-4 w-4 text-sky-500" />
                <span>Core Stack & Tools</span>
              </div>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {TECH_STACK.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-paper-300 bg-paper-50 px-2.5 py-1 font-mono text-[11px] font-medium text-neutral-800 dark:border-obsidian-700 dark:bg-obsidian-800 dark:text-neutral-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </SpotlightCard>

            {/* Academic & Personal Interests Card */}
            <SpotlightCard className="p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
                <Compass className="h-4 w-4 text-sky-500" />
                <span>Academic & Personal Interests</span>
              </div>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {ACADEMIC_INTERESTS.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg border border-paper-200 bg-paper-50 px-2.5 py-1 text-[11px] font-medium text-neutral-700 dark:border-obsidian-700/80 dark:bg-obsidian-800/70 dark:text-neutral-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </SpotlightCard>

            {/* Official CV & Portfolio Download Card */}
            <SpotlightCard className="p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-obsidian-950">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-950 dark:text-white">
                    Official CV & Certificates
                  </h4>
                  <p className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400">
                    Complete 15-page dossier with certificates, photos & full
                    Curriculum Vitae (PDF).
                  </p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <a
                  href={PROFILE.cvPath}
                  download="Shamsiddin_Bakhodirov_CV.pdf"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-neutral-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-obsidian-950 dark:hover:bg-neutral-200"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={PROFILE.cvPath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-paper-300 bg-paper-50 px-3 py-2 text-xs font-semibold text-neutral-800 transition-colors hover:border-neutral-500 dark:border-obsidian-700 dark:bg-obsidian-800 dark:text-neutral-200"
                >
                  <span>View</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </SpotlightCard>
          </div>
        </aside>
      </div>
    </section>
  )
}
