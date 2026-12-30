import type { Metadata } from 'next'
import { PlainPage } from '@/components/plain-page'
import { CONTACT_EMAIL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'How notex handles the small amount of data it needs to run sign-in and scoped access.',
  alternates: { canonical: '/privacy' },
  openGraph: { url: '/privacy', title: 'Privacy — notex' },
}

export default function PrivacyPage() {
  return (
    <PlainPage eyebrow="Privacy" title="Short, because there is little to say.">
      <p>
        This public site sets no tracking cookies and collects no personal information. Basic, anonymous traffic metrics
        may be recorded to keep the service healthy.
      </p>
      <h2>Signed-in areas</h2>
      <p>
        When you sign in, notex stores the minimum needed to authenticate you and to decide which applications you may
        open: an identifier, your email address, your access grants and a timestamped record of access.
      </p>
      <h2>Where data lives</h2>
      <p>
        notex is hosted entirely in the Kingdom of Saudi Arabia to preserve data sovereignty. All data is encrypted in
        transit and stored at rest on encrypted disks.
      </p>
      <h2>Sharing</h2>
      <p>Data is never sold, rented or used for advertising. It is only shared where required by law.</p>
      <h2>Your rights</h2>
      <p>
        You can ask for a copy of your data or for its deletion at any time by writing to{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-foreground underline underline-offset-4">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </PlainPage>
  )
}
