import React, { useRef } from 'react'

interface SpotlightCardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    el.style.setProperty('--mouse-x', `${x}px`)
    el.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`spotlight-card min-w-0 rounded-2xl border border-paper-300/90 bg-white/90 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 hover:border-neutral-400/80 hover:shadow-md dark:border-obsidian-700/90 dark:bg-obsidian-900/90 dark:shadow-none dark:hover:border-neutral-600/80 ${className}`}
    >
      <div className="relative z-10 h-full min-w-0">{children}</div>
    </div>
  )
}
