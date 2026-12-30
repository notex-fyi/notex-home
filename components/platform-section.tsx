import wallPlatform from '@/public/images/wall-platform.webp'
import { RevealSection } from './reveal-section'

const principles = [
  { title: 'Unlisted by default', body: 'Never indexed. Never announced.' },
  { title: 'One door, many rooms', body: 'One sign-in. Each identity sees only its rooms.' },
  { title: 'Disposable on purpose', body: 'Spin up for a review. Retire the week after.' },
]

export function PlatformSection() {
  return (
    <RevealSection
      id="platform"
      index="01"
      eyebrow="Platform"
      wallpaper={wallPlatform}
      title={
        <>
          notex powers your <span className="festival-text">data-driven</span> prototypes.
        </>
      }
      lead="Analytics, integrations and apps — sovereign in KSA, shared on your terms."
    >
      <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border/60 md:grid-cols-3">
        {principles.map((p) => (
          <li key={p.title} data-reveal className="flex flex-col gap-5 bg-background/75 p-8 backdrop-blur-sm md:p-10">
            <span className="najdi w-12 text-accent" aria-hidden="true" />
            <h3 className="font-display text-xl font-medium md:text-2xl">{p.title}</h3>
            <p className="text-lg leading-relaxed text-muted-foreground">{p.body}</p>
          </li>
        ))}
      </ul>
    </RevealSection>
  )
}
