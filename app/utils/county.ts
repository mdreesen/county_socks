// Dates are handled in Flathead County's own time zone, whatever the visitor's device says.
export interface Day { y: number; m: number; d: number; dow: number; mins: number }
export interface Place { name: string; phone: string; hours: string; open: Record<number, [number, number]>; holidays: 'waste' | 'office' }

const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export function countyNow(date = new Date()): Day {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Denver', year: 'numeric', month: 'numeric', day: 'numeric',
    weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(date).map((x) => [x.type, x.value]))
  return { y: +p.year!, m: +p.month!, d: +p.day!, dow: names.indexOf(p.weekday!), mins: +p.hour! * 60 + +p.minute! }
}
const dow = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d)).getUTCDay()
const nth = (y: number, m: number, wd: number, n: number) => 1 + ((wd - dow(y, m, 1) + 7) % 7) + (n - 1) * 7
const last = (y: number, m: number, wd: number) => {
  const end = new Date(Date.UTC(y, m, 0)).getUTCDate()
  return end - ((dow(y, m, end) - wd + 7) % 7)
}

/** Landfill list is published by the county. Office list matches the county’s published 2026 and 2027 holidays. */
export function holidayName(kind: Place['holidays'], y: number, m: number, d: number): string | null {
  const shared: [string, number, number][] = [
    ['New Year’s Day', 1, 1], ['Memorial Day', 5, last(y, 5, 1)], ['Independence Day', 7, 4],
    ['Labor Day', 9, nth(y, 9, 1, 1)], ['Thanksgiving', 11, nth(y, 11, 4, 4)], ['Christmas Day', 12, 25],
  ]
  const list = kind === 'waste' ? shared : [
    ...shared,
    ['Martin Luther King Jr. Day', 1, nth(y, 1, 1, 3)], ['Presidents’ Day', 2, nth(y, 2, 1, 3)],
    ['Columbus Day', 10, nth(y, 10, 1, 2)], ['Veterans Day', 11, 11],
    ...(y % 2 === 0 ? [['Election Day', 11, nth(y, 11, 1, 1) + 1]] : []),
  ] as [string, number, number][]
  const hit = list.find(([, hm, hd]) => hm === m && hd === d)
  if (hit) return hit[0]
  // Offices observe a Sunday holiday on Monday and a Saturday holiday on Friday.
  const shift = { 1: -1, 5: 1 }[dow(y, m, d)]
  if (kind === 'office' && shift) {
    const s = new Date(Date.UTC(y, m - 1, d + shift))
    return list.find(([, hm, hd]) => hm === s.getUTCMonth() + 1 && hd === s.getUTCDate())?.[0] ?? null
  }
  return null
}

const clock = (n: number) => n === 720 ? 'noon' : `${((Math.floor(n / 60) + 11) % 12) + 1}${n % 60 ? ':' + String(n % 60).padStart(2, '0') : ''} ${n < 720 ? 'am' : 'pm'}`
export function status(p: Place, now: Day): { open: boolean; text: string } {
  const h = holidayName(p.holidays, now.y, now.m, now.d)
  if (h) return { open: false, text: `Closed for ${h}` }
  const t = p.open[now.dow]
  if (t && now.mins >= t[0] && now.mins < t[1]) return { open: true, text: `Open until ${clock(t[1])}` }
  if (t && now.mins < t[0]) return { open: false, text: `Opens at ${clock(t[0])}` }
  return { open: false, text: t ? 'Closed for the day' : 'Closed today' }
}

/** Next property tax date, moved to the next business day as the county's rule says. */
export function nextTaxDue(now: Day) {
  const today = Date.UTC(now.y, now.m - 1, now.d)
  for (const [y, m, d] of [[now.y - 1, 11, 30], [now.y, 5, 31], [now.y, 11, 30], [now.y + 1, 5, 31]] as const) {
    let t = Date.UTC(y, m - 1, d)
    for (;;) {
      const x = new Date(t)
      if (x.getUTCDay() % 6 && !holidayName('office', x.getUTCFullYear(), x.getUTCMonth() + 1, x.getUTCDate())) break
      t += 864e5
    }
    if (t >= today) {
      return {
        days: Math.round((t - today) / 864e5),
        date: new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(t),
        half: m === 11 ? 'First' : 'Second',
        moved: t !== Date.UTC(y, m - 1, d),
      }
    }
  }
  return null
}

const week = (a: number, b: number, days = [1, 2, 3, 4, 5]) => Object.fromEntries(days.map((d) => [d, [a, b]])) as Place['open']
export const places: Place[] = [
  { name: 'Treasurer (property tax)', phone: '(406) 758-5680', hours: 'Mon to Fri, 8 am to 4:30 pm', open: week(480, 990), holidays: 'office' },
  { name: 'Motor Vehicles', phone: '(406) 758-5690', hours: 'Mon to Fri, 8 am to 4:30 pm', open: week(480, 990), holidays: 'office' },
  { name: 'County landfill', phone: '(406) 758-5910', hours: 'Every day, 8 am to 5 pm', open: week(480, 1020, [0, 1, 2, 3, 4, 5, 6]), holidays: 'waste' },
  { name: 'Clerk of Court', phone: '(406) 758-5870', hours: 'Mon to Fri, 8 am to 5 pm', open: week(480, 1020), holidays: 'office' },
  { name: 'Elections', phone: '(406) 758-5535', hours: 'Mon to Fri, 8 am to 5 pm', open: week(480, 1020), holidays: 'office' },
]
export const tel = (p: string) => 'tel:+1' + p.replace(/\D/g, '').replace(/^1(?=\d{10})/, '').slice(0, 10)

/** "2027-01-05T18:00" to parts for display. The value is already county time. */
export function eventDate(start: string) {
  const t = new Date(start + ':00Z')
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...o }).format(t)
  return { day: f({ weekday: 'long', month: 'long', day: 'numeric' }), time: clock(t.getUTCHours() * 60 + t.getUTCMinutes()) }
}
export const stamp = (n: Day) => `${n.y}-${String(n.m).padStart(2, '0')}-${String(n.d).padStart(2, '0')}T${String(Math.floor(n.mins / 60)).padStart(2, '0')}:${String(n.mins % 60).padStart(2, '0')}`
