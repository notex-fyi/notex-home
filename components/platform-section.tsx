import { RevealSection } from './reveal-section'

const principles = [
  {
    title: 'Unlisted by default',
    body: 'Nothing hosted here is indexed, announced or linked from the outside. An app exists only for the people it was made for.',
  },
  {
    title: 'One door, many rooms',
    body: 'A single sign-in sits in front of everything. Behind it, each identity sees a different set of rooms — and never the others.',
  },
  {
    title: 'Disposable on purpose',
    body: 'Prototypes are allowed to be temporary. Spin one up for a review, retire it the week after, keep the record of who saw what.',
  },
]

export function PlatformSection() {
  return (
    <RevealSection
      id="platform"
      index="01"
      eyebrow="Platform"
      title={
        <>
          A neutral home for the work that comes <span className="text-primary">before</span> the launch.
        </>
      }
    >
      <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
        {principles.map((p) => (
          <li key={p.title} data-reveal className="flex flex-col gap-6 bg-background p-8 md:p-10">
            <span className="najdi w-12 text-accent" aria-hidden="true" />
            <h3 className="font-display text-xl font-medium">{p.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{p.body}</p>
          </li>
        ))}
      </ul>
    </RevealSection>
  )
}
