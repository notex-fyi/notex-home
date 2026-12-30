'use client'

import { useRef, type ReactNode } from 'react'
import Image, { type StaticImageData } from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

type Props = {
  id: string
  index: string
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  wallpaper?: StaticImageData
  children: ReactNode
  onReveal?: (scope: HTMLElement) => void
}

export function RevealSection({ id, index, eyebrow, title, lead, wallpaper, children, onReveal }: Props) {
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
        if (wallpaper) {
          gsap.fromTo(
            '[data-wallpaper]',
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        }
        if (root.current && onReveal) onReveal(root.current)
      })
    },
    { scope: root },
  )

  return (
    <section id={id} ref={root} className="relative scroll-mt-10 overflow-hidden border-t border-border">
      {wallpaper && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div data-wallpaper className="absolute -inset-y-[8%] inset-x-0">
            <Image src={wallpaper} alt="" fill sizes="100vw" className="object-cover opacity-60" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/30 to-transparent" />
        </div>
      )}
      <div className="relative mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32 lg:pl-28">
        <div className="mb-10 flex items-center gap-4 text-xs tracking-[0.3em] text-muted-foreground uppercase" data-reveal>
          <span className="tabular-nums text-primary">{index}</span>
          <span className="h-px w-8 bg-border" />
          {eyebrow}
        </div>
        <h2
          data-reveal
          className="max-w-4xl font-display text-3xl leading-tight font-semibold tracking-tight text-balance md:text-5xl"
        >
          {title}
        </h2>
        {lead && (
          <p data-reveal className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-foreground/80 md:text-2xl">
            {lead}
          </p>
        )}
        <div className="mt-14 md:mt-20">{children}</div>
      </div>
    </section>
  )
}
