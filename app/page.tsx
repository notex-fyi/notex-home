import { SiteHeader } from '@/components/site-header'
import { SideRail } from '@/components/side-rail'
import { Hero } from '@/components/hero'
import { PlatformSection } from '@/components/platform-section'
import { AccessSection } from '@/components/access-section'
import { WorkspacesSection } from '@/components/workspaces-section'
import { NotesSection } from '@/components/notes-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <SideRail />
      <main>
        <Hero />
        <PlatformSection />
        <AccessSection />
        <WorkspacesSection />
        <NotesSection />
      </main>
      <SiteFooter />
    </>
  )
}
