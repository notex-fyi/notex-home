export const SITE_URL = 'https://notex.fyi'
export const SITE_NAME = 'notex'
export const SITE_TITLE = 'notex — quiet infrastructure for unfinished things'
export const SITE_DESCRIPTION =
  'notex is an independent hosting layer for prototypes, demos and small tools — hosted entirely in Saudi Arabia, encrypted in transit and at rest. One sign-in, scoped access, nothing listed in public.'

export const SOVEREIGNTY_LINE = 'Hosted in KSA • Encrypted in transit • Encrypted at rest'

export const SOVEREIGNTY = [
  { title: 'Hosted entirely in KSA', body: 'Every app, file and record stays inside the Kingdom.' },
  { title: 'Encrypted in transit', body: 'All traffic travels over TLS, end to end.' },
  { title: 'Encrypted at rest', body: 'Data sits on fully encrypted disks.' },
] as const
export const THEME_COLOR = '#03211c'

export const LOGIN_URL = 'https://login.notex.fyi'
export const CONTACT_EMAIL = 'hello@notex.fyi'

export const sections = [
  { id: 'top', label: 'Index' },
  { id: 'platform', label: 'Platform' },
  { id: 'features', label: 'Features' },
  { id: 'integrations', label: 'Integrations' },
  { id: 'access', label: 'Access' },
  { id: 'workspaces', label: 'Workspaces' },
  { id: 'articles', label: 'Articles' },
  { id: 'notes', label: 'Notes' },
] as const
