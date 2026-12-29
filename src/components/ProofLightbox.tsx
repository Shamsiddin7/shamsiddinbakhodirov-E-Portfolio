import React, { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ShieldCheck, X } from 'lucide-react'
import { ProofMedia } from '../data/profile'

interface ProofLightboxProps {
  items: ProofMedia[]
  activeIndex: number
  title: string
  onClose: () => void
  onChangeIndex: (idx: number) => void
}

export const ProofLightbox: React.FC<ProofLightboxProps> = ({
  items,
  activeIndex,
  title,
  onClose,
  onChangeIndex,
}) => {
  const isOpen = items.length > 0 && activeIndex >= 0
  const current = isOpen ? items[activeIndex] : null

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((activeIndex + 1) % items.length)
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length)
      }
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, items.length, activeIndex, onClose, onChangeIndex])

  return (
    <AnimatePresence>
      {isOpen && current && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Document preview: ${title}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-obsidian-900 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{title}</span>
                </div>
                <p className="mt-0.5 truncate text-xs text-neutral-300">
                  {current.caption}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {items.length > 1 && (
                  <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[11px] text-neutral-300">
                    {activeIndex + 1} / {items.length}
                  </span>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close document preview"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-black/50 p-3 sm:p-5">
              {current.type === 'video' ? (
                <video
                  key={current.src}
                  src={current.src}
                  poster={current.poster}
                  controls
                  autoPlay
                  loop={current.loop}
                  muted
                  playsInline
                  onLoadedMetadata={(e) => {
                    e.currentTarget.muted = true
                    e.currentTarget.volume = 0
                  }}
                  onVolumeChange={(e) => {
                    if (!e.currentTarget.muted || e.currentTarget.volume !== 0) {
                      e.currentTarget.muted = true
                      e.currentTarget.volume = 0
                    }
                  }}
                  className="max-h-[75vh] w-auto max-w-full rounded-lg bg-black shadow-lg"
                />
              ) : (
                <img
                  src={current.src}
                  alt={current.caption}
                  className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain shadow-lg"
                />
              )}

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous item"
                    className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur transition-colors hover:bg-black/85"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                    aria-label="Next item"
                    className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur transition-colors hover:bg-black/85"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
