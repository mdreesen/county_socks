import { defineEventHandler } from 'nuxt/server'

export default defineEventHandler(async (event) => {
  const [services, departments] = await Promise.all([
    queryCollection(event, 'services').all(),
    queryCollection(event, 'departments').all(),
  ])
  return [
    ...services.map((s) => ({ kind: 'Service', title: s.title, text: s.summary, words: `${s.keywords.join(' ')} ${s.topic}`, to: s.path })),
    ...departments.map((d) => ({ kind: 'Department', title: d.name, text: d.does, words: d.slug, to: `/departments#${d.slug}`, phone: d.phone })),
  ]
})
