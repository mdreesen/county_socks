// Newest first. `label` replaces the date when there is one.
export interface NewsItem { date: string, title: string, text: string, url: string, label?: string }

export const news: NewsItem[] = [
  {
    date: '2026-12-20',
    title: 'School board candidates can file until February 8',
    text: 'Filing for special districts runs January 19 to February 3. The election is May 4.',
    url: 'https://flatheadcounty.gov/department-directory/election',
    label: 'Elections',
  },
  {
    date: '2026-12-18',
    title: 'How the county’s snow plows work',
    text: 'The Public Works director explains plowing in a radio interview.',
    url: 'https://flatheadcounty.gov/department-directory/commissioners-office/public_information_office/article/19561',
  },
  {
    date: '2026-12-10',
    title: 'Ashley Frechette is the new County Attorney',
    text: 'The commissioners made the appointment after Travis Ahner became a judge.',
    url: 'https://flatheadcounty.gov/department-directory/commissioners-office/public_information_office/article/19504',
  },
]
