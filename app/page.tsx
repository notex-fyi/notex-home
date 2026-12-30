import { SiteHeader } from '@/components/site-header'
import { SideRail } from '@/components/side-rail'
import { Hero } from '@/components/hero'
import { SovereigntyBand } from '@/components/sovereignty-band'
import { PlatformSection } from '@/components/platform-section'
import { FeaturesSection } from '@/components/features-section'
import { IntegrationsSection } from '@/components/integrations-section'
import { AccessSection } from '@/components/access-section'
import { WorkspacesSection } from '@/components/workspaces-section'
import { ArticlesSection } from '@/components/articles-section'
import { NotesSection } from '@/components/notes-section'
import { SiteFooter } from '@/components/site-footer'
import { getArticleSummaries } from '@/lib/articles'

export default async function Page() {
  const articles = await getArticleSummaries()
  return (
    <>
      <SiteHeader />
      <SideRail />
      <main>
        <Hero />
        <SovereigntyBand />
        <PlatformSection />
        <FeaturesSection />
        <IntegrationsSection />
        <AccessSection />
        <WorkspacesSection />
        <ArticlesSection articles={articles} />
        <NotesSection />
      </main>
      <SiteFooter />
    </>
  )
}
