import { Lock } from 'lucide-react'
import { LOGIN_URL } from '@/lib/site'
import wallWorkspaces from '@/public/images/wall-workspaces.webp'
import { RevealSection } from './reveal-section'

const tiles = [
  { kind: 'Dashboard', status: 'Live', redact: 'w-24' },
  { kind: 'Field kit', status: 'Pilot', redact: 'w-16' },
  { kind: 'Simulator', status: 'Live', redact: 'w-28' },
  { kind: 'Assistant', status: 'Pilot', redact: 'w-20' },
  { kind: 'Viewer', status: 'Sunset', redact: 'w-14' },
  { kind: 'Generator', status: 'Live', redact: 'w-24' },
]

const statusColor: Record<string, string> = {
  Live: 'bg-primary',
  Pilot: 'bg-accent',
  Sunset: 'bg-muted-foreground',
}

export function WorkspacesSection() {
  return (
    <RevealSection
      id="workspaces"
      index="04"
      eyebrow="Workspaces"
      wallpaper={wallWorkspaces}
      lead="Invite only. Sign in to see yours."
      title={
        <>
          Currently hosting a handful of things you <span className="text-primary">can&apos;t see</span> yet.
        </>
      }
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((t, i) => (
          <li key={i} data-reveal>
            <a
              href={LOGIN_URL}
              className="group flex h-full flex-col justify-between gap-12 rounded-lg border border-border bg-card/75 p-6 backdrop-blur-sm transition-colors hover:border-primary/60"
            >
              <div className="flex items-center justify-between text-xs tracking-widest text-muted-foreground uppercase">
                <span className="inline-flex items-center gap-2">
                  <span className={`size-1.5 rounded-full ${statusColor[t.status]}`} />
                  {t.status}
                </span>
                <Lock className="size-4 transition-colors group-hover:text-primary" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-lg font-medium text-foreground/80">
                  <span className={`redacted ${t.redact}`} aria-hidden="true" />
                  <span className="sr-only">Private</span> {t.kind}
                </span>
                <span className="text-sm text-muted-foreground">Invite only &middot; sign in to view</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </RevealSection>
  )
}
