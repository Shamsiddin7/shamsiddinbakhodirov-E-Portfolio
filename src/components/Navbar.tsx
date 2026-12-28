import React from 'react'
import { Command, Download, Moon, Sun } from 'lucide-react'
import { PROFILE } from '../data/profile'

interface NavbarProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  onOpenCommand: () => void
}

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Work', href: '#work' },
  { label: 'Dossier', href: '#dossier' },
  { label: 'Contact', href: '#contact' },
]

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenCommand,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-paper-300/80 bg-paper-100/80 backdrop-blur-xl transition-colors duration-300 dark:border-obsidian-700/80 dark:bg-obsidian-950/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a
          href="#overview"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900 font-mono text-xs font-bold tracking-tight text-white transition-transform duration-200 group-hover:scale-105 dark:bg-white dark:text-obsidian-950">
            SB
          </span>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-white">
              {PROFILE.fullName}
            </span>
            <span className="mt-0.5 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
              {theme === 'dark' ? 'Neo-Bento · Tech' : 'Swiss Editorial · CV'}
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-1 rounded-full border border-paper-300/80 bg-white/70 px-1.5 py-1 dark:border-obsidian-700/80 dark:bg-obsidian-900/70">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-neutral-600 transition-colors hover:bg-paper-200/70 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-obsidian-800 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open Command Palette"
            className="flex items-center gap-2 rounded-xl border border-paper-300 bg-white px-2.5 py-1.5 text-xs text-neutral-600 transition-colors hover:border-neutral-400 hover:text-neutral-950 dark:border-obsidian-700 dark:bg-obsidian-900 dark:text-neutral-400 dark:hover:border-neutral-500 dark:hover:text-white"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Jump...</span>
            <kbd className="rounded bg-paper-200/90 px-1.5 py-0.5 font-mono text-[10px] font-medium text-neutral-700 dark:bg-obsidian-800 dark:text-neutral-300">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle Dark and Light Mode"
            title={
              theme === 'dark'
                ? 'Switch to Swiss Editorial Light Mode'
                : 'Switch to Neo-Bento Dark Mode'
            }
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-paper-300 bg-white text-neutral-700 transition-all hover:border-neutral-400 hover:text-neutral-950 dark:border-obsidian-700 dark:bg-obsidian-900 dark:text-neutral-300 dark:hover:border-neutral-500 dark:hover:text-white"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-neutral-800" />
            )}
          </button>

          <a
            href={PROFILE.cvPath}
            download="Shamsiddin_Bakhodirov_CV.pdf"
            className="inline-flex items-center gap-1.5 rounded-xl bg-neutral-900 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:bg-neutral-800 active:scale-[0.98] dark:bg-white dark:text-obsidian-950 dark:hover:bg-neutral-200"
          >
            <Download className="h-3.5 w-3.5" />
            <span>CV</span>
            <span className="hidden sm:inline">(PDF)</span>
          </a>
        </div>
      </div>
    </header>
  )
}
