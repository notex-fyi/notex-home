import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export async function getPublishedArticles() {
  const entries = await cms.getEntries('articles')
  return entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => String(b.data.date).localeCompare(String(a.data.date)))
}
