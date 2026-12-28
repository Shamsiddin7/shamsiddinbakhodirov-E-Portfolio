import React from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react'
import { PROFILE } from '../data/profile'
import { SpotlightCard } from './SpotlightCard'

interface ContactFooterProps {
  onCopyEmail: () => void
  copied: boolean
  onOpenCommand: () => void
}

export const ContactFooter: React.FC<ContactFooterProps> = ({
  onCopyEmail,
  copied,
  onOpenCommand,
}) => {
  return (
    <footer id="contact" className="scroll-mt-24 pt-10 pb-14">
      <SpotlightCard className="p-6 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400">
              03 — Contact & Collaboration
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-3xl">
              Let’s build something{' '}
              <span className="font-serif font-normal italic text-neutral-600 dark:text-sky-300">
                worth remembering.
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              Open to university admissions conversations, CS/AI research
              opportunities, front-end engineering internships, and student tech
              initiatives.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 lg:col-span-5">
            <div className="flex flex-wrap gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-obsidian-950 dark:hover:bg-neutral-200"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </a>
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-paper-300 bg-paper-50 px-4 py-3 text-sm font-semibold text-neutral-800 transition-colors hover:border-neutral-500 dark:border-obsidian-700 dark:bg-obsidian-800 dark:text-neutral-100"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">
                      Copied
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-paper-300 bg-white px-3 py-2.5 text-xs font-semibold text-neutral-700 transition-colors hover:border-neutral-500 hover:text-neutral-950 dark:border-obsidian-700 dark:bg-obsidian-950/60 dark:text-neutral-300 dark:hover:border-neutral-500 dark:hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-paper-300 bg-white px-3 py-2.5 text-xs font-semibold text-neutral-700 transition-colors hover:border-neutral-500 hover:text-neutral-950 dark:border-obsidian-700 dark:bg-obsidian-950/60 dark:text-neutral-300 dark:hover:border-neutral-500 dark:hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-paper-300 bg-white px-3 py-2.5 text-xs font-semibold text-neutral-700 transition-colors hover:border-neutral-500 hover:text-neutral-950 dark:border-obsidian-700 dark:bg-obsidian-950/60 dark:text-neutral-300 dark:hover:border-neutral-500 dark:hover:text-white"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{PROFILE.telegramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </SpotlightCard>

      <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-paper-300/80 pt-6 text-xs text-neutral-500 dark:border-obsidian-800 dark:text-neutral-400 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.location}
        </p>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] transition-colors hover:text-neutral-950 dark:hover:text-white"
          >
            <span>Press</span>
            <kbd className="rounded border border-paper-300 px-1.5 py-0.5 dark:border-obsidian-700">
              ⌘K
            </kbd>
            <span>anywhere</span>
          </button>
          <a
            href={PROFILE.cvPath}
            download="Shamsiddin_Bakhodirov_CV.pdf"
            className="inline-flex items-center gap-1 font-medium transition-colors hover:text-neutral-950 dark:hover:text-white"
          >
            <Download className="h-3.5 w-3.5" />
            <span>CV PDF</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  )
}
