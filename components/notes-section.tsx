import { RevealSection } from './reveal-section'

const notes = [
  {
    q: 'Who runs notex?',
    a: 'An independent operator. notex is not affiliated with, endorsed by, or acting on behalf of any organisation, event or client.',
  },
  {
    q: 'Can I request access?',
    a: 'Access is by invitation only. If something was made for you, you will already have a link.',
  },
  {
    q: 'What happens to my data?',
    a: 'Only what is needed to sign you in and record which apps you opened. No advertising, no resale, no profiling.',
  },
  {
    q: 'Where is my data stored?',
    a: 'Entirely in Saudi Arabia, to preserve data sovereignty. Everything is encrypted in transit and kept at rest on encrypted disks.',
  },
  {
    q: 'Is anything here final?',
    a: 'Rarely. Everything hosted on notex is a draft, a demo or an experiment, and should be treated that way.',
  },
]

export function NotesSection() {
  return (
    <RevealSection id="notes" index="07" eyebrow="Notes" title="A few honest answers.">
      <dl className="grid gap-x-16 md:grid-cols-2">
        {notes.map((n) => (
          <div key={n.q} data-reveal className="flex flex-col gap-3 border-t border-border py-8">
            <dt className="font-display text-xl font-medium">{n.q}</dt>
            <dd className="text-lg leading-relaxed text-muted-foreground">{n.a}</dd>
          </div>
        ))}
      </dl>
    </RevealSection>
  )
}
