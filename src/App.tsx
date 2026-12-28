import { useCallback, useEffect, useState } from 'react'
import { CaseStudy, PROFILE } from './data/profile'
import { Navbar } from './components/Navbar'
import { HeroBento } from './components/HeroBento'
import { FeaturedWork } from './components/FeaturedWork'
import { ExecutiveDossier } from './components/ExecutiveDossier'
import { ContactFooter } from './components/ContactFooter'
import { CommandPalette } from './components/CommandPalette'
import { CaseStudyModal } from './components/CaseStudyModal'

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark'
    const saved = window.localStorage.getItem('sb-theme')
    if (saved === 'light' || saved === 'dark') return saved
    return 'dark'
  })

  const [commandOpen, setCommandOpen] = useState(false)
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    window.localStorage.setItem('sb-theme', theme)
  }, [theme])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }, [])

  return (
    <div className="relative min-h-screen bg-paper-100 bg-grid-pattern text-neutral-900 transition-colors duration-300 dark:bg-obsidian-950 dark:text-neutral-100">
      {/* Subtle ambient glow in dark mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-0 mx-auto h-[420px] max-w-5xl bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.12),transparent_65%)] opacity-0 transition-opacity duration-500 dark:opacity-100"
      />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <HeroBento onCopyEmail={handleCopyEmail} copied={copied} />
        <FeaturedWork onSelectCase={setSelectedCase} />
        <ExecutiveDossier />
        <ContactFooter
          onCopyEmail={handleCopyEmail}
          copied={copied}
          onOpenCommand={() => setCommandOpen(true)}
        />
      </main>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onCopyEmail={handleCopyEmail}
      />

      <CaseStudyModal
        study={selectedCase}
        onClose={() => setSelectedCase(null)}
      />
    </div>
  )
}

export default App
