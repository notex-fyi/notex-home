'use client'

import { useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

type Props = {
  id: string
  index: string
  eyebrow: string
  title: ReactNode
  children: ReactNode
  onReveal?: (scope: HTMLElement) => void
}

export function RevealSection({ id, index, eyebrow, title, children, onReveal }: Props) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-reveal]', {
          opacity: 0,
          y: 40,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: root.current, start: 'top 75%' },
        })
        if (root.current && onReveal) onReveal(root.current)
      })
    },
    { scope: root },
  )

  return (
    <section id={id} ref={root} className="relative scroll-mt-10 border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32 lg:pl-28">
        <div className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div data-reveal className="flex items-center gap-4 text-xs tracking-[0.3em] text-muted-foreground uppercase">
            <span className="tabular-nums text-primary">{index}</span>
            <span className="h-px w-8 bg-border" />
            {eyebrow}
          </div>
        </div>
        <h2
          data-reveal
          className="mb-16 max-w-4xl font-display text-3xl leading-tight font-semibold tracking-tight text-balance md:text-5xl"
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}
