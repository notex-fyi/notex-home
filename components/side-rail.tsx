'use client'

import { useEffect, useState } from 'react'
import { sections } from '@/lib/site'

function useUtcClock() {
  const [time, setTime] = useState('--:--:--')
  useEffect(() => {
    const update = () => setTime(new Date().toISOString().slice(11, 19))
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

export function SideRail() {
  const [active, setActive] = useState<string>('top')
  const time = useUtcClock()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const s of sections) {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <nav
        aria-label="Sections"
        className="fixed top-1/2 left-6 z-30 hidden -translate-y-1/2 flex-col gap-5 lg:flex"
      >
        {sections.map((s, i) => {
          const isActive = active === s.id
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={isActive ? 'true' : undefined}
              className="group flex items-center gap-3 text-xs tracking-widest uppercase"
            >
              <span
                className={`h-px transition-all duration-500 ${isActive ? 'w-10 bg-primary' : 'w-4 bg-muted-foreground group-hover:w-6'}`}
              />
              <span
                className={`transition-colors ${isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}
              >
                <span className="tabular-nums text-muted-foreground">{String(i).padStart(2, '0')}</span> {s.label}
              </span>
            </a>
          )
        })}
      </nav>

      <div
        aria-hidden="true"
        className="fixed top-1/2 right-6 z-30 hidden -translate-y-1/2 items-center gap-4 text-xs tracking-widest whitespace-nowrap text-muted-foreground uppercase [writing-mode:vertical-rl] lg:flex"
      >
        <span className="inline-flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-accent" />
          All systems nominal
        </span>
        <span className="h-10 w-px bg-border" />
        <span>Hosted in KSA &middot; Encrypted</span>
        <span className="h-10 w-px bg-border" />
        <span className="tabular-nums">UTC {time}</span>
      </div>
    </>
  )
}
