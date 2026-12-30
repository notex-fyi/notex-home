import Image, { type StaticImageData } from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import oracle from '@/public/logos/oracle.svg'
import sap from '@/public/logos/sap.svg'
import powerBi from '@/public/logos/microsoft-power-bi.svg'
import m365 from '@/public/logos/microsoft-office.svg'
import sharepoint from '@/public/logos/microsoft-sharepoint.svg'
import jira from '@/public/logos/jira.svg'
import servicenow from '@/public/logos/servicenow.svg'
import teams from '@/public/logos/microsoft-teams.svg'
import dynamics from '@/public/logos/microsoft-dynamics-365.svg'
import salesforce from '@/public/logos/salesforce.svg'
import workday from '@/public/logos/workday.svg'
import snowflake from '@/public/logos/snowflake.svg'
import databricks from '@/public/logos/databricks.svg'
import tableau from '@/public/logos/tableau.svg'
import postgresql from '@/public/logos/postgresql.svg'
import excel from '@/public/logos/microsoft-excel.svg'
import slack from '@/public/logos/slack.svg'
import openapi from '@/public/logos/openapi.svg'
import { CONTACT_EMAIL } from '@/lib/site'
import { RevealSection } from './reveal-section'

type Integration = { name: string; kind: string; logo: StaticImageData; wide?: boolean }

const integrations: Integration[] = [
  { name: 'Oracle Primavera Unifier', kind: 'Project controls', logo: oracle, wide: true },
  { name: 'Oracle Fusion Cloud', kind: 'ERP', logo: oracle, wide: true },
  { name: 'SAP', kind: 'ERP', logo: sap },
  { name: 'SAP Ariba', kind: 'Procurement', logo: sap },
  { name: 'Power BI', kind: 'Analytics', logo: powerBi },
  { name: 'Microsoft 365', kind: 'Productivity', logo: m365 },
  { name: 'SharePoint', kind: 'Documents', logo: sharepoint },
  { name: 'Microsoft Teams', kind: 'Collaboration', logo: teams },
  { name: 'Dynamics 365', kind: 'CRM & ERP', logo: dynamics },
  { name: 'Jira', kind: 'Delivery', logo: jira },
  { name: 'ServiceNow', kind: 'Service management', logo: servicenow },
  { name: 'Salesforce', kind: 'CRM', logo: salesforce },
  { name: 'Workday', kind: 'HR & finance', logo: workday },
  { name: 'Snowflake', kind: 'Data warehouse', logo: snowflake },
  { name: 'Databricks', kind: 'Lakehouse', logo: databricks },
  { name: 'Tableau', kind: 'Analytics', logo: tableau },
  { name: 'PostgreSQL', kind: 'Database', logo: postgresql },
  { name: 'Excel', kind: 'Spreadsheets', logo: excel },
  { name: 'Slack', kind: 'Messaging', logo: slack },
]

export function IntegrationsSection() {
  return (
    <RevealSection
      id="integrations"
      index="03"
      eyebrow="Integrations"
      title={
        <>
          If it has an API, <span className="text-accent">notex speaks it.</span>
        </>
      }
      lead="Pull from the systems you already run. The data stays in KSA."
    >
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {integrations.map(({ name, kind, logo, wide }) => (
          <li
            key={name}
            data-reveal
            className="group relative flex aspect-square flex-col overflow-hidden rounded-lg bg-foreground ring-1 ring-border transition-shadow hover:ring-2 hover:ring-accent"
          >
            <div className="flex flex-1 items-center justify-center px-6 pb-16">
              <Image
                src={logo}
                alt=""
                className={`w-auto object-contain transition-transform duration-500 group-hover:scale-110 ${wide ? 'h-8 max-w-full' : 'h-16'}`}
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 bg-gradient-to-t from-background via-background/90 to-background/0 px-4 pt-10 pb-4 text-foreground">
              <span className="font-display text-base leading-snug font-medium text-balance">{name}</span>
              <span className="text-sm text-muted-foreground">{kind}</span>
            </div>
          </li>
        ))}
        <li data-reveal className="flex aspect-square">
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Integration%20request`}
            className="group relative flex w-full flex-col overflow-hidden rounded-lg border border-dashed border-accent/60 bg-accent/10 transition-colors hover:bg-accent/20"
          >
            <div className="flex flex-1 items-center justify-center pb-16">
              <Image src={openapi} alt="" className="h-14 w-auto opacity-90 invert" />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 px-4 pb-4">
              <div className="flex flex-col gap-1">
                <span className="font-display text-base leading-snug font-medium">Anything with an API</span>
                <span className="text-sm text-muted-foreground">REST, OData, SOAP, GraphQL</span>
              </div>
              <ArrowUpRight
                className="size-5 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </div>
          </a>
        </li>
      </ul>
      <p data-reveal className="mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Product names and logos are trademarks of their respective owners and are shown to indicate compatibility, not
        endorsement.
      </p>
    </RevealSection>
  )
}
