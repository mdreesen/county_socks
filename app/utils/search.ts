export interface Entry { title: string; text: string; words: string; to: string; kind: 'Service' | 'Department'; phone?: string }
const skip = new Set(['a', 'an', 'the', 'my', 'i', 'to', 'for', 'of', 'do', 'how', 'where', 'can', 'get', 'in', 'is', 'and', 'or', 'on', 'need', 'what'])
const split = (s: string) => s.toLowerCase().replace(/[’']/g, '').split(/[^a-z0-9]+/).filter(Boolean)
const stem = (w: string) => w.length > 3 ? w.replace(/(ies|es|s|ing)$/, '') : w
/** Ranks by where the word matches: title first, then keywords, then summary. */
export function search(list: Entry[], query: string): Entry[] {
  const all = split(query)
  const q = (all.filter((w) => !skip.has(w)).length ? all.filter((w) => !skip.has(w)) : all).map(stem)
  if (!q.length) return []
  const score = (text: string, w: string) => split(text).some((t) => stem(t) === w) ? 2 : split(text).some((t) => t.startsWith(w)) ? 1 : 0
  return list.map((e) => {
    let s = 0, hits = 0
    for (const w of q) {
      const n = score(e.title, w) * 5 + score(e.words, w) * 3 + score(e.text, w)
      if (n) hits++
      s += n
    }
    return { e, s: s * (hits / q.length) + (s && e.kind === 'Service' ? 1 : 0) }
  }).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).map((x) => x.e)
}
