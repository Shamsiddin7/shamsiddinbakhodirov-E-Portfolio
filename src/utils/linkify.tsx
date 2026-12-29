import React from 'react'

const INLINE_LINKS: Record<string, string> = {
  'itliveacademy.uz': 'https://itliveacademy.uz/',
  'smter.ru': 'https://smter.ru/',
  't.me/TheOpenBoard_com': 'https://t.me/TheOpenBoard_com',
}

const LINK_REGEX = /(itliveacademy\.uz|smter\.ru|t\.me\/TheOpenBoard_com)/g

export function renderTextWithLinks(text: string): React.ReactNode {
  const parts = text.split(LINK_REGEX)
  if (parts.length === 1) return text

  return parts.map((part, i) => {
    const href = INLINE_LINKS[part]
    if (href) {
      return (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-sky-600 underline decoration-sky-500/40 underline-offset-2 transition-colors hover:text-sky-500 hover:decoration-sky-500 dark:text-sky-400 dark:hover:text-sky-300"
        >
          {part}
        </a>
      )
    }
    return <React.Fragment key={i}>{part}</React.Fragment>
  })
}
