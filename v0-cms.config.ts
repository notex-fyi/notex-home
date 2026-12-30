import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig } from 'v0-cms/config'

export default defineConfig({
  collections: {
    articles: defineCollection({
      label: 'Articles',
      schema: defaultSchema.extend({
        category: z.enum(['Analytics', 'Integrations', 'Security', 'Infrastructure', 'Product']),
        readingTime: z.number().int().min(1).max(60),
      }),
    }),
  },
})
