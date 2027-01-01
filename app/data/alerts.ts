// Set `active` to true to show an alert across the top of every page.
export interface Alert { active: boolean, title: string, body: string, link?: string }

export const alerts: Alert[] = [
  {
    active: false,
    title: 'Example alert',
    link: '/services',
    body: 'Say what happened, who it affects and what to do.',
  },
]
