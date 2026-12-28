import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  MapPin,
  Send,
} from 'lucide-react'
import { HERO_METRICS, PROFILE } from '../data/profile'
import { SpotlightCard } from './SpotlightCard'

interface HeroBentoProps {
  onCopyEmail: () => void
  copied: boolean
}

export const HeroBento: React.FC<HeroBentoProps> = ({ onCopyEmail, copied }) => {
  const [localTime, setLocalTime] = useState<string>('')

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Tashkent',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date())
        setLocalTime(`${formatted} UZT`)
      } catch {
        setLocalTime('UTC+5')
      }
    }
    updateClock()
    const id = setInterval(updateClock, 30000)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="overview" className="scroll-mt-24 pt-8 pb-6 sm:pt-12 sm:pb-10">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Primary Identity Hero Card (8 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-8"
        >
          <SpotlightCard className="h-full p-6 sm:p-8 lg:p-10">
            <div className="flex h-full flex-col justify-between gap-8">
              <div>
                <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-paper-300 bg-paper-50 px-3 py-1.5 text-xs font-medium text-neutral-700 dark:border-obsidian-700 dark:bg-obsidian-800/80 dark:text-neutral-300 sm:rounded-full sm:py-1">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span>{PROFILE.statusText}</span>
                </div>

                <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-neutral-950 dark:text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
                  Shamsiddin{' '}
                  <span className="font-serif font-normal italic text-neutral-700 dark:text-sky-300">
                    Bakhodirov
                  </span>
                </h1>

                <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-sky-700 dark:text-sky-400 sm:text-sm">
                  {PROFILE.roleHeadline}
                </p>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-[17px]">
                  {PROFILE.heroBio}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-paper-200 pt-6 dark:border-obsidian-700/80">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-neutral-800 active:scale-[0.98] dark:bg-white dark:text-obsidian-950 dark:hover:bg-neutral-200"
                  >
                    <span>Explore Work</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <a
                    href={PROFILE.cvPath}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-paper-300 bg-paper-50 px-4 py-2.5 text-sm font-semibold text-neutral-800 transition-colors hover:border-neutral-400 hover:bg-white dark:border-obsidian-700 dark:bg-obsidian-800 dark:text-neutral-100 dark:hover:border-neutral-500"
                  >
                    <Download className="h-4 w-4" />
                    <span>Full CV (PDF)</span>
                  </a>

                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-paper-300 bg-transparent px-3.5 py-2.5 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950 dark:border-obsidian-700 dark:text-neutral-300 dark:hover:border-neutral-500 dark:hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span className="text-emerald-600 dark:text-emerald-400">
                          Email Copied
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    title="GitHub · Shamsiddin7"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-paper-300 bg-paper-50 text-neutral-700 transition-colors hover:border-neutral-500 hover:text-neutral-950 dark:border-obsidian-700 dark:bg-obsidian-800/80 dark:text-neutral-300 dark:hover:border-neutral-500 dark:hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn · Shamsiddin Bahodirov"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-paper-300 bg-paper-50 text-neutral-700 transition-colors hover:border-neutral-500 hover:text-neutral-950 dark:border-obsidian-700 dark:bg-obsidian-800/80 dark:text-neutral-300 dark:hover:border-neutral-500 dark:hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Telegram"
                    title="Telegram · @soez7"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-paper-300 bg-paper-50 text-neutral-700 transition-colors hover:border-neutral-500 hover:text-neutral-950 dark:border-obsidian-700 dark:bg-obsidian-800/80 dark:text-neutral-300 dark:hover:border-neutral-500 dark:hover:text-white"
                  >
                    <Send className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Portrait Card (4 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-4"
        >
          <SpotlightCard className="group h-full p-3">
            <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-xl bg-paper-200 dark:bg-obsidian-800">
              <img
                src={PROFILE.portraitPath}
                alt="Shamsiddin Bakhodirov portrait"
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-black/45 px-3 py-2 text-xs text-white backdrop-blur-md">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" />
                  {PROFILE.location}
                </span>
                <span className="font-mono text-[11px] text-neutral-300">
                  {localTime || 'UTC+5'}
                </span>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* 4 Impact Metric Bento Cards */}
        {HERO_METRICS.map((metric, idx) => (
          <motion.a
            key={metric.id}
            href={metric.targetSection}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.14 + idx * 0.05 }}
            className="lg:col-span-3 block focus:outline-none"
          >
            <SpotlightCard className="group h-full p-5">
              <div className="flex items-start justify-between gap-2">
                <span className="text-3xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
                  {metric.value}
                </span>
                <ArrowUpRight className="h-4 w-4 text-neutral-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-500" />
              </div>
              <p className="mt-1.5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                {metric.detail}
              </p>
            </SpotlightCard>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
