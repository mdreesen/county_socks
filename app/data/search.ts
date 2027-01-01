// Everything the search box looks through, built from the services and departments lists.
import type { Entry } from '../utils/search.ts'
import { services } from './services.ts'
import { departments } from './departments.ts'

export const searchEntries: Entry[] = [
  ...services.map((s) => ({ kind: 'Service' as const, title: s.title, text: s.summary, words: `${s.keywords.join(' ')} ${s.topic}`, to: s.path })),
  ...departments.map((d) => ({ kind: 'Department' as const, title: d.name, text: d.does, words: d.slug, to: `/departments#${d.slug}`, phone: d.phone })),
]
