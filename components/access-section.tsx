'use client'

import { gsap } from 'gsap'
import { RevealSection } from './reveal-section'

const apps = ['Atlas', 'Ledger', 'Kiosk', 'Relay', 'Pulse']
const identities = [
  { name: 'Studio', grants: [1, 1, 1, 1, 1] },
  { name: 'Partner · N', grants: [1, 0, 0, 1, 0] },
  { name: 'Reviewer 03', grants: [0, 1, 0, 0, 0] },
  { name: 'Partner · E', grants: [0, 0, 1, 0, 1] },
  { name: 'Guest link', grants: [0, 0, 0, 0, 1] },
]

const steps = [
  { k: 'Identify', v: 'Every visitor signs in at a single address. No app ever handles a password.' },
  { k: 'Scope', v: 'Each identity is mapped to the exact apps it may open — nothing more is ever rendered.' },
  { k: 'Expire', v: 'Grants can carry an end date. When it passes, the room quietly disappears.' },
]

function animateMatrix(scope: HTMLElement) {
  gsap.from(scope.querySelectorAll('[data-dot]'), {
    scale: 0,
    opacity: 0,
    duration: 0.6,
    ease: 'back.out(2)',
    stagger: { each: 0.03, grid: [5, 5], from: 'start' },
    scrollTrigger: { trigger: scope.querySelector('[data-matrix]'), start: 'top 75%' },
  })
}

export function AccessSection() {
  return (
    <RevealSection
      id="access"
      index="03"
      eyebrow="Access"
      title={
        <>
          You see one door. notex decides which <span className="text-festival">rooms</span> exist for you.
        </>
      }
      onReveal={animateMatrix}
    >
      <div className="grid gap-16 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <figure data-reveal data-matrix className="rounded-lg border border-border bg-card p-6 md:p-8">
          <figcaption className="mb-6 flex items-center justify-between text-xs tracking-widest text-muted-foreground uppercase">
            <span>Access map</span>
            <span className="inline-flex items-center gap-2">
              <span className="size-2 rounded-full bg-primary" /> granted
              <span className="ml-3 size-2 rounded-full border border-muted-foreground" /> hidden
            </span>
          </figcaption>
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th scope="col" className="sr-only">
                  Identity
                </th>
                {apps.map((a) => (
                  <th key={a} scope="col" className="pb-4 text-center font-normal text-muted-foreground">
                    {a}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {identities.map((id) => (
                <tr key={id.name} className="border-t border-border">
                  <th scope="row" className="py-4 pr-4 text-left font-medium whitespace-nowrap">
                    {id.name}
                  </th>
                  {id.grants.map((g, i) => (
                    <td key={apps[i]} className="py-4 text-center">
                      <span className="sr-only">{g ? 'granted' : 'hidden'}</span>
                      <span
                        data-dot
                        aria-hidden="true"
                        className={`inline-block size-3 rounded-full ${g ? 'bg-primary shadow-[0_0_16px_var(--primary)]' : 'border border-muted-foreground/50'}`}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </figure>

        <ol className="flex flex-col">
          {steps.map((s) => (
            <li key={s.k} data-reveal className="flex flex-col gap-2 border-t border-border py-6 first:border-t-0 first:pt-0">
              <h3 className="font-display text-lg font-medium">{s.k}</h3>
              <p className="leading-relaxed text-muted-foreground">{s.v}</p>
            </li>
          ))}
        </ol>
      </div>
    </RevealSection>
  )
}
