import type { ReactNode } from 'react'
import { SiteHeader } from './site-header'
import { SiteFooter } from './site-footer'

export function PlainPage({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 pt-40 pb-24 md:px-10">
        <p className="mb-6 inline-flex items-center gap-3 text-xs tracking-[0.3em] text-muted-foreground uppercase">
          <span className="najdi w-10 text-primary" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mb-12 font-display text-4xl font-semibold tracking-tight text-balance md:text-6xl">{title}</h1>
        <div className="flex flex-col gap-6 leading-relaxed text-muted-foreground [&_h2]:mt-6 [&_h2]:font-display [&_h2]:text-lg [&_h2]:text-foreground">
          {children}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
