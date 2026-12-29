import React, { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Moon,
  Search,
  Send,
  Sun,
} from 'lucide-react'
import { PROFILE } from '../data/profile'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  onCopyEmail: () => void
}

interface CommandItem {
  id: string
  group: 'Navigation' | 'Actions' | 'Links & Demos'
  label: string
  hint?: string
  icon: React.ReactNode
  run: () => void
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  theme,
  onToggleTheme,
  onCopyEmail,
}) => {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)

  const items = useMemo<CommandItem[]>(
    () => [
      {
        id: 'nav-overview',
        group: 'Navigation',
        label: 'Jump to Overview',
        hint: '#overview',
        icon: <ArrowRight className="h-4 w-4" />,
        run: () => {
          document.querySelector('#overview')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-work',
        group: 'Navigation',
        label: 'Jump to Flagship Work & Projects',
        hint: '#work',
        icon: <ArrowRight className="h-4 w-4" />,
        run: () => {
          document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-dossier',
        group: 'Navigation',
        label: 'Jump to Executive Dossier & CV',
        hint: '#dossier',
        icon: <ArrowRight className="h-4 w-4" />,
        run: () => {
          document.querySelector('#dossier')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Jump to Contact',
        hint: '#contact',
        icon: <ArrowRight className="h-4 w-4" />,
        run: () => {
          document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label:
          theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: 'Theme',
        icon:
          theme === 'dark' ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4" />
          ),
        run: onToggleTheme,
      },
      {
        id: 'act-cv',
        group: 'Actions',
        label: 'Download Official CV (PDF)',
        hint: 'PDF',
        icon: <Download className="h-4 w-4" />,
        run: () => {
          window.open(PROFILE.cvPath, '_blank', 'noopener,noreferrer')
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: <Copy className="h-4 w-4" />,
        run: onCopyEmail,
      },
      {
        id: 'ext-github',
        group: 'Links & Demos',
        label: 'Open GitHub Profile (Shamsiddin7)',
        hint: '38 Repos',
        icon: <Github className="h-4 w-4" />,
        run: () => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'ext-linkedin',
        group: 'Links & Demos',
        label: 'Open LinkedIn Profile',
        icon: <Linkedin className="h-4 w-4" />,
        run: () => window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'ext-telegram',
        group: 'Links & Demos',
        label: 'Message on Telegram (@soez7)',
        icon: <Send className="h-4 w-4" />,
        run: () => window.open(PROFILE.telegramUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'ext-itlive',
        group: 'Links & Demos',
        label: 'Live Site: IT Live Academy',
        hint: 'itliveacademy.uz',
        icon: <ExternalLink className="h-4 w-4" />,
        run: () => window.open('https://itliveacademy.uz/', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'ext-smarter',
        group: 'Links & Demos',
        label: 'Company Site: SMARTER Outsourcing',
        hint: 'smter.ru',
        icon: <ExternalLink className="h-4 w-4" />,
        run: () => window.open('https://smter.ru/', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'ext-burger',
        group: 'Links & Demos',
        label: 'Live Demo: Burger_Js',
        hint: 'GitHub Pages',
        icon: <ExternalLink className="h-4 w-4" />,
        run: () =>
          window.open(
            'https://shamsiddin7.github.io/Burger_Js/',
            '_blank',
            'noopener,noreferrer'
          ),
      },
      {
        id: 'ext-clerksy',
        group: 'Links & Demos',
        label: 'Live Demo: clerksy',
        hint: 'GitHub Pages',
        icon: <ExternalLink className="h-4 w-4" />,
        run: () =>
          window.open(
            'https://shamsiddin7.github.io/clerksy/',
            '_blank',
            'noopener,noreferrer'
          ),
      },
      {
        id: 'ext-myteam',
        group: 'Links & Demos',
        label: 'Live Demo: MyTeam',
        hint: 'GitHub Pages',
        icon: <ExternalLink className="h-4 w-4" />,
        run: () =>
          window.open(
            'https://shamsiddin7.github.io/MyTeam/',
            '_blank',
            'noopener,noreferrer'
          ),
      },
    ],
    [theme, onToggleTheme, onCopyEmail]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        (i.hint && i.hint.toLowerCase().includes(q))
    )
  }, [items, query])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query, open])

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        )
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        )
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault()
        filtered[selectedIndex].run()
        onClose()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, filtered, selectedIndex, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-paper-300 bg-white shadow-2xl dark:border-obsidian-700 dark:bg-obsidian-900"
          >
            <div className="flex items-center gap-3 border-b border-paper-200 px-4 py-3.5 dark:border-obsidian-700">
              <Search className="h-4 w-4 text-neutral-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search sections, CV, demos..."
                className="w-full bg-transparent text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none dark:text-white"
              />
              <kbd className="rounded border border-paper-300 px-1.5 py-0.5 font-mono text-[10px] text-neutral-500 dark:border-obsidian-700 dark:text-neutral-400">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-xs text-neutral-500">
                  No matching commands for “{query}”.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        item.run()
                        onClose()
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs transition-colors ${
                        active
                          ? 'bg-neutral-900 text-white dark:bg-white dark:text-obsidian-950'
                          : 'text-neutral-700 hover:bg-paper-100 dark:text-neutral-300 dark:hover:bg-obsidian-800'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 font-medium">
                        {item.icon}
                        <span>{item.label}</span>
                      </span>
                      {item.hint && (
                        <span
                          className={`font-mono text-[10px] ${
                            active
                              ? 'text-neutral-300 dark:text-neutral-600'
                              : 'text-neutral-400 dark:text-neutral-500'
                          }`}
                        >
                          {item.hint}
                        </span>
                      )}
                    </button>
                  )
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-paper-200 bg-paper-50 px-4 py-2 font-mono text-[10px] text-neutral-500 dark:border-obsidian-800 dark:bg-obsidian-950/60 dark:text-neutral-400">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>Shamsiddin Bakhodirov · ⌘K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
