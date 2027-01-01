
import type { DefineComponent } from 'vue'
import type * as _components from "./types/component-types"
export * from "./types/component-types"

export type HydrationStrategies = {
  hydrateOnVisible?: IntersectionObserverInit | true
  hydrateOnIdle?: number | true
  hydrateOnInteraction?: keyof HTMLElementEventMap | Array<keyof HTMLElementEventMap> | true
  hydrateOnMediaQuery?: string
  hydrateAfter?: number
  hydrateWhen?: boolean
  hydrateNever?: true
}
export type LazyComponent<T> = DefineComponent<HydrationStrategies, {}, {}, {}, {}, {}, {}, { hydrated: () => void }> & T


type _LazyHydrationProps = HydrationStrategies & { onHydrated?: () => void }
type _LazyEmit = (event: 'hydrated') => void
type _LazyContext<R> = [0] extends [1 & R]
  ? R
  : '__ctx' extends keyof R
    ? R extends { __ctx?: infer Ctx }
      ? Omit<R, '__ctx'> & {
          __ctx?: Ctx extends { props?: infer P, emit?: infer E }
            ? Omit<Ctx, 'props' | 'emit'> & {
                props: P & _LazyHydrationProps
                emit: E & _LazyEmit
              }
            : Ctx
        }
      : R
    : R

declare function _lazy<P, A extends unknown[], R extends { __ctx?: unknown }>(component: (props: P, ...args: A) => R): (props: P & _LazyHydrationProps, ...args: A) => _LazyContext<R>
declare function _lazy<T>(component: T): LazyComponent<T>

function _lazy_NuxtWelcome (component: typeof _components.NuxtWelcome) { return _lazy(component) }
function _lazy_NuxtLayout (component: typeof _components.NuxtLayout) { return _lazy(component) }
function _lazy_NuxtErrorBoundary (component: typeof _components.NuxtErrorBoundary) { return _lazy(component) }
function _lazy_ClientOnly (component: typeof _components.ClientOnly) { return _lazy(component) }
function _lazy_DevOnly (component: typeof _components.DevOnly) { return _lazy(component) }
function _lazy_ServerPlaceholder (component: typeof _components.ServerPlaceholder) { return _lazy(component) }
function _lazy_NuxtLink (component: typeof _components.NuxtLink) { return _lazy(component) }
function _lazy_NuxtLoadingIndicator (component: typeof _components.NuxtLoadingIndicator) { return _lazy(component) }
function _lazy_NuxtTime (component: typeof _components.NuxtTime) { return _lazy(component) }
function _lazy_NuxtRouteAnnouncer (component: typeof _components.NuxtRouteAnnouncer) { return _lazy(component) }
function _lazy_NuxtAnnouncer (component: typeof _components.NuxtAnnouncer) { return _lazy(component) }
function _lazy_NuxtImg (component: typeof _components.NuxtImg) { return _lazy(component) }
function _lazy_NuxtPicture (component: typeof _components.NuxtPicture) { return _lazy(component) }
function _lazy_NuxtPage (component: typeof _components.NuxtPage) { return _lazy(component) }
function _lazy_NoScript (component: typeof _components.NoScript) { return _lazy(component) }
function _lazy_Link (component: typeof _components.Link) { return _lazy(component) }
function _lazy_Base (component: typeof _components.Base) { return _lazy(component) }
function _lazy_Title (component: typeof _components.Title) { return _lazy(component) }
function _lazy_Meta (component: typeof _components.Meta) { return _lazy(component) }
function _lazy_Style (component: typeof _components.Style) { return _lazy(component) }
function _lazy_Head (component: typeof _components.Head) { return _lazy(component) }
function _lazy_Html (component: typeof _components.Html) { return _lazy(component) }
function _lazy_Body (component: typeof _components.Body) { return _lazy(component) }
function _lazy_NuxtIsland (component: typeof _components.NuxtIsland) { return _lazy(component) }
/**
 * Lazy-loaded version of `<NuxtWelcome>`.
 *
 * Displays the welcome screen used by new Nuxt projects.
 *
 * @see https://nuxt.com/docs/5.x/api/components/nuxt-welcome
 */
export declare const LazyNuxtWelcome: ReturnType<typeof _lazy_NuxtWelcome>
/**
 * Lazy-loaded version of `<NuxtLayout>`.
 *
 * Renders the selected layout around pages or error content.
 *
 * @see https://nuxt.com/docs/5.x/api/components/nuxt-layout
 */
export declare const LazyNuxtLayout: ReturnType<typeof _lazy_NuxtLayout>
/**
 * Lazy-loaded version of `<NuxtErrorBoundary>`.
 *
 * Catches errors from its default slot, on the server and the client, and renders an error slot.
 *
 * @see https://nuxt.com/docs/5.x/api/components/nuxt-error-boundary
 */
export declare const LazyNuxtErrorBoundary: ReturnType<typeof _lazy_NuxtErrorBoundary>
/**
 * Lazy-loaded version of `<ClientOnly>`.
 *
 * Renders its default slot only on the client, with an optional server fallback.
 *
 * @see https://nuxt.com/docs/5.x/api/components/client-only
 */
export declare const LazyClientOnly: ReturnType<typeof _lazy_ClientOnly>
/**
 * Lazy-loaded version of `<DevOnly>`.
 *
 * Renders its content only during development.
 *
 * @see https://nuxt.com/docs/5.x/api/components/dev-only
 */
export declare const LazyDevOnly: ReturnType<typeof _lazy_DevOnly>
export declare const LazyServerPlaceholder: ReturnType<typeof _lazy_ServerPlaceholder>
/**
 * Lazy-loaded version of `<NuxtLink>`.
 *
 * A drop-in replacement for Vue Router's `<RouterLink>` and the HTML `<a>` element.
 *
 * @see https://nuxt.com/docs/5.x/api/components/nuxt-link
 */
export declare const LazyNuxtLink: ReturnType<typeof _lazy_NuxtLink>
/**
 * Lazy-loaded version of `<NuxtLoadingIndicator>`.
 *
 * Displays a progress bar during page navigation.
 *
 * @see https://nuxt.com/docs/5.x/api/components/nuxt-loading-indicator
 */
export declare const LazyNuxtLoadingIndicator: ReturnType<typeof _lazy_NuxtLoadingIndicator>
/**
 * Lazy-loaded version of `<NuxtTime>`.
 *
 * Formats dates and times consistently across server and client using the user's locale.
 *
 * @see https://nuxt.com/docs/5.x/api/components/nuxt-time
 */
export declare const LazyNuxtTime: ReturnType<typeof _lazy_NuxtTime>
/**
 * Lazy-loaded version of `<NuxtRouteAnnouncer>`.
 *
 * Announces route changes to assistive technologies using the current page title.
 *
 * @see https://nuxt.com/docs/5.x/api/components/nuxt-route-announcer
 */
export declare const LazyNuxtRouteAnnouncer: ReturnType<typeof _lazy_NuxtRouteAnnouncer>
/**
 * Lazy-loaded version of `<NuxtAnnouncer>`.
 *
 * Announces dynamic content changes to assistive technologies.
 *
 * @see https://nuxt.com/docs/5.x/api/components/nuxt-announcer
 */
export declare const LazyNuxtAnnouncer: ReturnType<typeof _lazy_NuxtAnnouncer>
/**
 * Lazy-loaded version of `<NuxtImg>`.
 *
 * Renders an optimized image through the Nuxt Image module.
 *
 * @see https://nuxt.com/docs/5.x/api/components/nuxt-img
 */
export declare const LazyNuxtImg: ReturnType<typeof _lazy_NuxtImg>
/**
 * Lazy-loaded version of `<NuxtPicture>`.
 *
 * Renders responsive optimized images through the Nuxt Image module.
 *
 * @see https://nuxt.com/docs/5.x/api/components/nuxt-picture
 */
export declare const LazyNuxtPicture: ReturnType<typeof _lazy_NuxtPicture>
/**
 * Lazy-loaded version of `<NuxtPage>`.
 *
 * Renders the current page from the `pages/` directory.
 *
 * @see https://nuxt.com/docs/5.x/api/components/nuxt-page
 */
export declare const LazyNuxtPage: ReturnType<typeof _lazy_NuxtPage>
export declare const LazyNoScript: ReturnType<typeof _lazy_NoScript>
export declare const LazyLink: ReturnType<typeof _lazy_Link>
export declare const LazyBase: ReturnType<typeof _lazy_Base>
export declare const LazyTitle: ReturnType<typeof _lazy_Title>
export declare const LazyMeta: ReturnType<typeof _lazy_Meta>
export declare const LazyStyle: ReturnType<typeof _lazy_Style>
export declare const LazyHead: ReturnType<typeof _lazy_Head>
export declare const LazyHtml: ReturnType<typeof _lazy_Html>
export declare const LazyBody: ReturnType<typeof _lazy_Body>
/**
 * Lazy-loaded version of `<NuxtIsland>`.
 *
 * Renders a non-interactive server component without shipping client-side JavaScript.
 *
 * @see https://nuxt.com/docs/5.x/api/components/nuxt-island
 */
export declare const LazyNuxtIsland: ReturnType<typeof _lazy_NuxtIsland>

export declare const componentNames: string[]
