const live = process.env.SITE_LIVE === 'true'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/content', '@nuxt/image', '@nuxt/icon/module'],
  css: [
    '@fontsource-variable/archivo/index.css',
    '@fontsource-variable/public-sans/index.css',
    '~/assets/main.css',
  ],
  content: { experimental: { sqliteConnector: 'native' } },
  devtools: { enabled: true },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: (t) => (t ? `${t} | Flathead County concept` : 'Flathead County website concept'),
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        // Hidden from search engines until launch, so nobody mistakes the concept for the real county site.
        // Build with SITE_LIVE=true once the county has approved it.
        { name: 'robots', content: live ? 'index, follow' : 'noindex, nofollow' },
        { name: 'theme-color', content: '#0b4656' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/icon.svg' }],
    },
  },
  nitro: { prerender: { crawlLinks: true, routes: ['/', '/search', '/api/search-index.json'], failOnError: true } },
})
