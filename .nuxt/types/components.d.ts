
import type { DefineComponent, SlotsType, VNodeProps } from 'vue'

type IslandSerialized<T> = T extends string | number | boolean | null | undefined
  ? T
  : T extends ((...args: any[]) => any) | Date | Map<any, any> | Set<any> | RegExp | bigint | symbol
    ? never
    : T extends object
      ? { [K in keyof T]: IslandSerialized<T[K]> }
      : T
type IslandProps<T> = T extends new (...args: any) => { $props: infer P }
  ? new () => { $props: { [K in keyof P]: K extends `on${Capitalize<string>}` | keyof VNodeProps ? P[K] : P[K] & IslandSerialized<P[K]> } }
  : unknown
export type IslandComponent<T> = DefineComponent<{}, {refresh: () => Promise<void>}, {}, {}, {}, {}, {}, {}, string, {}, {}, {}, SlotsType<{ fallback: { error: unknown } }>> & T & IslandProps<T>

interface _GlobalComponents {
  /**
   * Displays the welcome screen used by new Nuxt projects.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-welcome
   */
  NuxtWelcome: typeof import("../../node_modules/nuxt/dist/app/components/welcome.vue")['default']
  /**
   * Renders the selected layout around pages or error content.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-layout
   */
  NuxtLayout: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-layout.mjs")['default']
  /**
   * Catches errors from its default slot, on the server and the client, and renders an error slot.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-error-boundary
   */
  NuxtErrorBoundary: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
  /**
   * Renders its default slot only on the client, with an optional server fallback.
   *
   * @see https://nuxt.com/docs/5.x/api/components/client-only
   */
  ClientOnly: typeof import("../../node_modules/nuxt/dist/app/components/client-only.mjs")['default']
  /**
   * Renders its content only during development.
   *
   * @see https://nuxt.com/docs/5.x/api/components/dev-only
   */
  DevOnly: typeof import("../../node_modules/nuxt/dist/app/components/dev-only.mjs")['default']
  ServerPlaceholder: typeof import("../../node_modules/nuxt/dist/app/components/server-placeholder.mjs")['default']
  /**
   * A drop-in replacement for Vue Router's `<RouterLink>` and the HTML `<a>` element.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-link
   */
  NuxtLink: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-link.mjs")['default']
  /**
   * Displays a progress bar during page navigation.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-loading-indicator
   */
  NuxtLoadingIndicator: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-loading-indicator.mjs")['default']
  /**
   * Formats dates and times consistently across server and client using the user's locale.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-time
   */
  NuxtTime: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
  /**
   * Announces route changes to assistive technologies using the current page title.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-route-announcer
   */
  NuxtRouteAnnouncer: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-route-announcer.mjs")['default']
  /**
   * Announces dynamic content changes to assistive technologies.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-announcer
   */
  NuxtAnnouncer: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-announcer.mjs")['default']
  /**
   * Renders an optimized image through the Nuxt Image module.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-img
   */
  NuxtImg: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs.mjs")['NuxtImg']
  /**
   * Renders responsive optimized images through the Nuxt Image module.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-picture
   */
  NuxtPicture: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs.mjs")['NuxtPicture']
  /**
   * Renders the current page from the `pages/` directory.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-page
   */
  NuxtPage: typeof import("../../node_modules/nuxt/dist/pages/runtime/page-placeholder.mjs")['default']
  NoScript: typeof import("../../node_modules/nuxt/dist/head/runtime/components.mjs")['NoScript']
  Link: typeof import("../../node_modules/nuxt/dist/head/runtime/components.mjs")['Link']
  Base: typeof import("../../node_modules/nuxt/dist/head/runtime/components.mjs")['Base']
  Title: typeof import("../../node_modules/nuxt/dist/head/runtime/components.mjs")['Title']
  Meta: typeof import("../../node_modules/nuxt/dist/head/runtime/components.mjs")['Meta']
  Style: typeof import("../../node_modules/nuxt/dist/head/runtime/components.mjs")['Style']
  Head: typeof import("../../node_modules/nuxt/dist/head/runtime/components.mjs")['Head']
  Html: typeof import("../../node_modules/nuxt/dist/head/runtime/components.mjs")['Html']
  Body: typeof import("../../node_modules/nuxt/dist/head/runtime/components.mjs")['Body']
  /**
   * Renders a non-interactive server component without shipping client-side JavaScript.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-island
   */
  NuxtIsland: typeof import("../../node_modules/nuxt/dist/islands-v2/runtime/nuxt-island.mjs")['default']
  /**
   * Lazy-loaded version of `<NuxtWelcome>`.
   *
   * Displays the welcome screen used by new Nuxt projects.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-welcome
   */
  LazyNuxtWelcome: typeof import('../components').LazyNuxtWelcome
  /**
   * Lazy-loaded version of `<NuxtLayout>`.
   *
   * Renders the selected layout around pages or error content.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-layout
   */
  LazyNuxtLayout: typeof import('../components').LazyNuxtLayout
  /**
   * Lazy-loaded version of `<NuxtErrorBoundary>`.
   *
   * Catches errors from its default slot, on the server and the client, and renders an error slot.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-error-boundary
   */
  LazyNuxtErrorBoundary: typeof import('../components').LazyNuxtErrorBoundary
  /**
   * Lazy-loaded version of `<ClientOnly>`.
   *
   * Renders its default slot only on the client, with an optional server fallback.
   *
   * @see https://nuxt.com/docs/5.x/api/components/client-only
   */
  LazyClientOnly: typeof import('../components').LazyClientOnly
  /**
   * Lazy-loaded version of `<DevOnly>`.
   *
   * Renders its content only during development.
   *
   * @see https://nuxt.com/docs/5.x/api/components/dev-only
   */
  LazyDevOnly: typeof import('../components').LazyDevOnly
  LazyServerPlaceholder: typeof import('../components').LazyServerPlaceholder
  /**
   * Lazy-loaded version of `<NuxtLink>`.
   *
   * A drop-in replacement for Vue Router's `<RouterLink>` and the HTML `<a>` element.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-link
   */
  LazyNuxtLink: typeof import('../components').LazyNuxtLink
  /**
   * Lazy-loaded version of `<NuxtLoadingIndicator>`.
   *
   * Displays a progress bar during page navigation.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-loading-indicator
   */
  LazyNuxtLoadingIndicator: typeof import('../components').LazyNuxtLoadingIndicator
  /**
   * Lazy-loaded version of `<NuxtTime>`.
   *
   * Formats dates and times consistently across server and client using the user's locale.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-time
   */
  LazyNuxtTime: typeof import('../components').LazyNuxtTime
  /**
   * Lazy-loaded version of `<NuxtRouteAnnouncer>`.
   *
   * Announces route changes to assistive technologies using the current page title.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-route-announcer
   */
  LazyNuxtRouteAnnouncer: typeof import('../components').LazyNuxtRouteAnnouncer
  /**
   * Lazy-loaded version of `<NuxtAnnouncer>`.
   *
   * Announces dynamic content changes to assistive technologies.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-announcer
   */
  LazyNuxtAnnouncer: typeof import('../components').LazyNuxtAnnouncer
  /**
   * Lazy-loaded version of `<NuxtImg>`.
   *
   * Renders an optimized image through the Nuxt Image module.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-img
   */
  LazyNuxtImg: typeof import('../components').LazyNuxtImg
  /**
   * Lazy-loaded version of `<NuxtPicture>`.
   *
   * Renders responsive optimized images through the Nuxt Image module.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-picture
   */
  LazyNuxtPicture: typeof import('../components').LazyNuxtPicture
  /**
   * Lazy-loaded version of `<NuxtPage>`.
   *
   * Renders the current page from the `pages/` directory.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-page
   */
  LazyNuxtPage: typeof import('../components').LazyNuxtPage
  LazyNoScript: typeof import('../components').LazyNoScript
  LazyLink: typeof import('../components').LazyLink
  LazyBase: typeof import('../components').LazyBase
  LazyTitle: typeof import('../components').LazyTitle
  LazyMeta: typeof import('../components').LazyMeta
  LazyStyle: typeof import('../components').LazyStyle
  LazyHead: typeof import('../components').LazyHead
  LazyHtml: typeof import('../components').LazyHtml
  LazyBody: typeof import('../components').LazyBody
  /**
   * Lazy-loaded version of `<NuxtIsland>`.
   *
   * Renders a non-interactive server component without shipping client-side JavaScript.
   *
   * @see https://nuxt.com/docs/5.x/api/components/nuxt-island
   */
  LazyNuxtIsland: typeof import('../components').LazyNuxtIsland
}

declare module 'vue' {
  export interface GlobalComponents extends _GlobalComponents { }
}

export {}
