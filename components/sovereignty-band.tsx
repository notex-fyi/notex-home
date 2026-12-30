import { HardDrive, Lock, MapPin } from 'lucide-react'
import { SOVEREIGNTY } from '@/lib/site'

const icons = [MapPin, Lock, HardDrive]

export function SovereigntyBand() {
  return (
    <section aria-label="Data sovereignty" className="border-y border-border bg-card/40">
      <ul className="mx-auto grid max-w-7xl gap-px px-5 md:grid-cols-3 md:px-10 lg:pl-28">
        {SOVEREIGNTY.map((item, i) => {
          const Icon = icons[i]
          return (
            <li key={item.title} className="flex items-start gap-4 py-8 md:px-6 md:first:pl-0">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-lg font-medium">{item.title}</h2>
                <p className="leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
