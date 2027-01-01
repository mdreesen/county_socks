import { defineCollection, defineContentConfig, z } from '@nuxt/content'

// Adding a service to the site means adding one file to content/services.
// The build fails if a required field is missing.
export default defineContentConfig({
  collections: {
    services: defineCollection({
      type: 'page',
      source: 'services/*.md',
      schema: z.object({
        summary: z.string(),
        topic: z.string(),
        department: z.string(),
        keywords: z.array(z.string()),
        top: z.number().optional(),
        hint: z.string().optional(),
        action: z.object({ label: z.string(), url: z.string() }),
        facts: z.array(z.object({ label: z.string(), value: z.string() })),
        source: z.string(),
      }),
    }),
    departments: defineCollection({
      type: 'data',
      source: 'departments/*.yml',
      schema: z.object({
        slug: z.string(),
        name: z.string(),
        does: z.string(),
        phone: z.string(),
        address: z.string().optional(),
        hours: z.string().optional(),
        url: z.string(),
        group: z.string(),
      }),
    }),
    events: defineCollection({
      type: 'data',
      source: 'events/*.yml',
      // start is local county time, e.g. 2027-01-05T18:00
      schema: z.object({ title: z.string(), start: z.string(), note: z.string(), url: z.string() }),
    }),
    news: defineCollection({
      type: 'data',
      source: 'news/*.yml',
      schema: z.object({ date: z.string(), title: z.string(), text: z.string(), url: z.string(), label: z.string().optional() }),
    }),
    alerts: defineCollection({
      type: 'data',
      source: 'alerts/*.yml',
      schema: z.object({ active: z.boolean(), title: z.string(), body: z.string(), link: z.string().optional() }),
    }),
  },
})
