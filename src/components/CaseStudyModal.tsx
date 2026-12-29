import React, { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ExternalLink, Play, ShieldCheck, X, ZoomIn } from 'lucide-react'
import { CaseStudy, ProofMedia } from '../data/profile'
import { renderTextWithLinks } from '../utils/linkify'

interface CaseStudyModalProps {
  study: CaseStudy | null
  onClose: () => void
  onOpenProof: (items: ProofMedia[], title: string, index?: number) => void
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  study,
  onClose,
  onOpenProof,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (study) {
      window.addEventListener('keydown', onKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [study, onClose])

  return (
    <AnimatePresence>
      {study && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-paper-300 bg-white p-5 shadow-2xl dark:border-obsidian-700 dark:bg-obsidian-900 sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-sky-700 dark:text-sky-400">
                  {study.badge} · {study.period}
                </p>
                <h3
                  id="case-study-title"
                  className="mt-1.5 text-2xl font-bold tracking-tight text-neutral-950 dark:text-white"
                >
                  {study.title}
                </h3>
                <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                  Role: {study.role}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-paper-300 text-neutral-600 transition-colors hover:bg-paper-100 hover:text-neutral-950 dark:border-obsidian-700 dark:text-neutral-400 dark:hover:bg-obsidian-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2.5">
              {study.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-paper-200 bg-paper-50 p-3 dark:border-obsidian-700 dark:bg-obsidian-800/70"
                >
                  <div className="text-base font-bold text-neutral-950 dark:text-white">
                    {m.value}
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Context
                </h4>
                <p className="mt-1.5">{renderTextWithLinks(study.context)}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Execution & Engineering
                </h4>
                <ul className="mt-2 space-y-2">
                  {study.execution.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                      <span>{renderTextWithLinks(point)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Verified Outcomes
                </h4>
                <ul className="mt-2 space-y-2">
                  {study.impact.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{renderTextWithLinks(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {study.proof && study.proof.length > 0 ? (
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Supporting Documents & Photos
                  </h4>
                  <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {study.proof.map((doc, idx) => (
                      <button
                        key={doc.src}
                        type="button"
                        onClick={() => onOpenProof(study.proof!, study.title, idx)}
                        className="group overflow-hidden rounded-xl border border-paper-300 bg-paper-50 text-left transition-all hover:border-sky-500/60 dark:border-obsidian-700 dark:bg-obsidian-800/70"
                      >
                        <div className="relative h-36 w-full overflow-hidden bg-black dark:bg-obsidian-950">
                          {doc.type === 'video' ? (
                            <video
                              src={`${doc.src}#t=0.1`}
                              muted
                              playsInline
                              preload="metadata"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          ) : (
                            <img
                              src={doc.src}
                              alt={doc.caption}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          )}
                          {doc.type === 'video' ? (
                            <>
                              <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/40">
                                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/65 text-white shadow-lg backdrop-blur transition-transform duration-200 group-hover:scale-110">
                                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                                </span>
                              </span>
                              <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur">
                                <Play className="h-3 w-3 fill-current" />
                                Watch
                              </span>
                            </>
                          ) : (
                            <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur">
                              <ZoomIn className="h-3 w-3" />
                              Zoom
                            </span>
                          )}
                        </div>
                        <p className="line-clamp-2 p-2.5 text-[11px] leading-snug text-neutral-600 dark:text-neutral-300">
                          {doc.caption}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : study.verificationNote ? (
                <div className="flex items-center gap-2.5 rounded-xl border border-paper-200 bg-paper-50 px-3.5 py-3 text-xs text-neutral-700 dark:border-obsidian-700 dark:bg-obsidian-800/60 dark:text-neutral-300">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{study.verificationNote}</span>
                </div>
              ) : null}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-paper-200 pt-5 dark:border-obsidian-700">
              <div className="flex flex-wrap gap-1.5">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-paper-200/80 px-2 py-0.5 font-mono text-[11px] text-neutral-700 dark:bg-obsidian-800 dark:text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-neutral-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-neutral-700 dark:bg-white dark:text-obsidian-950 dark:hover:bg-neutral-200"
                >
                  <span>{study.liveLabel || 'Visit Link'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
