import { BarChart3, Boxes, Database, KeyRound, Plug, Shapes } from 'lucide-react'
import wallFeatures from '@/public/images/wall-features.webp'
import { RevealSection } from './reveal-section'

const features = [
  { icon: BarChart3, title: 'Secure dashboards', body: 'Live analytics, visible only to invited eyes.' },
  { icon: Database, title: 'Scalable data storage', body: 'Encrypted disks in KSA. Grow when it’s earned.' },
  { icon: Boxes, title: 'Containerized apps', body: 'Every app in its own isolated box.' },
  { icon: Shapes, title: '3D / 4D modeling', body: 'Review models and timelines in the browser.' },
  { icon: Plug, title: 'Seamless integrations', body: 'Oracle, SAP, Microsoft 365 — anything with an API.' },
  { icon: KeyRound, title: 'Scoped access', body: 'Per-app permissions over TLS, fully audited.' },
]

export function FeaturesSection() {
  return (
    <RevealSection
      id="features"
      index="02"
      eyebrow="Key features"
      wallpaper={wallFeatures}
      title={
        <>
          Everything a prototype needs. <span className="text-primary">Nothing it doesn&apos;t.</span>
        </>
      }
      lead="Six building blocks, one quiet platform."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, body }) => (
          <li
            key={title}
            data-reveal
            className="group flex flex-col gap-6 rounded-lg border border-border bg-card/70 p-8 backdrop-blur-sm transition-colors hover:border-accent/60"
          >
            <span className="inline-flex size-12 items-center justify-center rounded-full bg-primary/15 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="font-display text-xl font-medium">{title}</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </RevealSection>
  )
}
