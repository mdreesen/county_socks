# Flathead County website concept

An independent redesign proposal built with Nuxt 5 (alpha) and Nuxt Content. It is not an official county website. Every page says so and is set to `noindex`.

## Run it

Needs Node 22.22 or later in the 22 line, 24.15 or later in the 24 line, or 26 and up.

    npm install
    npm run dev

`npm run generate` writes a static site to `.output/public`, which any web host can serve.
After that, `npm test` checks dates, hours and search. `npm run check` checks every page for accessibility and sideways scroll, and uses the navbar on phone, tablet and desktop sizes. It needs Playwright with Chromium.

## Edit it

- Services: one Markdown file each in `content/services`
- Departments: one file each in `content/departments`
- News and events: `content/news` and `content/events`. Past events hide themselves.
- Alerts: set `active: true` in a file in `content/alerts`
- Opening hours and holidays: `app/utils/county.ts`

## Confirm with the county before launch

- All content. It was gathered from public county pages in January 2027, and the county has not reviewed it. Hours for some offices came from search results, not the live page.
- News and events are a snapshot. A launch needs staff updates or a feed from the county calendar.
- The mark in the header is a placeholder, not the county seal.
- The hero shows a drawing. To use a photo the county has rights to, set `heroPhoto` in `app/app.config.ts`.
- Payments, permits and maps link to existing county pages. Nothing is integrated yet.
- Accessibility. Automated checks pass, but they do not prove WCAG 2.1 AA conformance. Plan keyboard and screen reader testing with people.
