'use client'

import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { LOGIN_URL } from '@/lib/site'
import { DuneScene } from './dune-scene'

gsap.registerPlugin(useGSAP)

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
        tl.from('[data-line] > span', { yPercent: 110, duration: 1.3, stagger: 0.12, delay: 0.3 })
          .from('[data-fade]', { opacity: 0, y: 16, duration: 0.9, stagger: 0.1 }, '-=0.8')
      })
    },
    { scope: root },
  )

  return (
    <section id="top" ref={root} className="relative h-svh min-h-[640px] overflow-hidden">
      <DuneScene />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />

      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-16 md:px-10 md:pb-20 lg:pl-28">
        <p data-fade className="mb-6 inline-flex items-center gap-3 text-xs tracking-[0.3em] text-muted-foreground uppercase">
          <span className="najdi w-10 text-accent" aria-hidden="true" />
          Unlisted by design &middot; Hosted in KSA
        </p>

        <h1 className="font-display text-5xl leading-[0.95] font-semibold tracking-tight text-balance sm:text-7xl lg:text-8xl">
          <span data-line className="block overflow-hidden pb-2">
            <span className="block">Where unfinished</span>
          </span>
          <span data-line className="block overflow-hidden pb-2">
            <span className="block">
              things <span className="festival-text">live.</span>
            </span>
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p data-fade className="max-w-md leading-relaxed text-pretty text-muted-foreground">
            Quiet infrastructure for prototypes, demos and small tools &mdash; hosted entirely in Saudi
            Arabia, encrypted in transit and at rest.
          </p>
          <div data-fade className="pointer-events-auto flex items-center gap-4">
            <a
              href={LOGIN_URL}
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 font-medium text-background transition-transform hover:-translate-y-0.5"
            >
              Enter workspace
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
            <a
              href="#platform"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm text-foreground transition-colors hover:border-foreground"
            >
              How it works
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
