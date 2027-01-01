# Flathead County website concept

An independent redesign proposal built with Nuxt 5 (alpha). It is not an official county website. The footer says so, and every page is set to `noindex` until launch.

## Run it

Needs Node 22.22 or later in the 22 line, 24.15 or later in the 24 line, or 26 and up.

    npm install
    npm run dev

`npm run generate` writes a static site to `.output/public`, which any web host can serve.
After that, `npm test` checks dates, hours and search. `npm run check` checks every page for accessibility and sideways scroll, and uses the navbar on phone, tablet and desktop sizes. It needs Playwright with Chromium.

## Search engines

Pages are set to `noindex` by default, so Lighthouse's SEO score is capped. To measure the launch version, build it with indexing on and audit it on your own computer:

    SITE_LIVE=true npm run build
    npm run preview

Then audit the address it prints. Use `build`, not `generate`, because `preview` needs a server build. Don't audit `npm run dev`: its developer tools lower the scores.

Use `SITE_LIVE=true` on a public host only after the county approves the site.

## Edit it

All content is in plain files in `app/data`. There is no database or CMS.

- `services.ts`: the service pages
- `departments.ts`: the office directory
- `news.ts`, `events.ts` and `alerts.ts`
- Opening hours and holidays are in `app/utils/county.ts`

## Confirm with the county before launch

- All content. It was gathered from public county pages in January 2027, and the county has not reviewed it. Hours for some offices came from search results, not the live page.
- News and events are a snapshot. A launch needs staff updates or a feed from the county calendar.
- The header uses the county seal. Get the county’s permission before putting the site online.
- The courthouse photo is `public/assets/court_house.webp`. Confirm you have the right to use it.
- Payments, permits and maps link to existing county pages. Nothing is integrated yet.
- Accessibility. Automated checks pass, but they do not prove WCAG 2.1 AA conformance. Plan keyboard and screen reader testing with people.
