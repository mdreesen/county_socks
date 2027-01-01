// `start` is county time. Past events hide themselves.
export interface CountyEvent { title: string, start: string, note: string, url: string }

export const events: CountyEvent[] = [
  {
    title: 'Board of Adjustment',
    start: '2027-01-05T18:00',
    note: 'Open to the public. Agenda items can change.',
    url: 'https://flatheadcounty.gov/county-calendar/calendar-event-detail/board-adjustment-meeting-4',
  },
  {
    title: 'Dementia 101: types and stages',
    start: '2027-01-13T10:30',
    note: 'South Campus Conference Room, 40 11th Street West.',
    url: 'https://flatheadcounty.gov/county-calendar/calendar-event-detail/monthly-dementia-education-series',
  },
]
