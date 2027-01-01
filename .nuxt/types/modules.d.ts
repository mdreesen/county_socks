import { NuxtModule, ModuleDependencyMeta } from '@nuxt/schema'
declare module '@nuxt/schema' {
  interface ModuleDependencies {
    ["@nuxt/devtools-onboard"]?: ModuleDependencyMeta<typeof import("@nuxt/devtools-onboard").default extends NuxtModule<infer O> ? (typeof import("@nuxt/devtools-onboard").default extends NuxtModule<any, infer D, false> ? D extends { '~input': infer I } ? unknown extends I ? Partial<O> : I : Partial<O> : Partial<O>) | false : Record<string, unknown>> | false
  }
  interface NuxtOptions {
    /**
     * Configuration for `@nuxt/devtools-onboard`
     */
    ["@nuxt/devtools-onboard"]: typeof import("@nuxt/devtools-onboard").default extends NuxtModule<infer O, any, boolean> ? (typeof import("@nuxt/devtools-onboard").default extends NuxtModule<any, infer D, false> ? D extends { '~input': infer I } ? unknown extends I ? O : I : O : O) | false : Record<string, any> | false
  }
  interface NuxtConfig {
    /**
     * Configuration for `@nuxt/devtools-onboard`
     */
    ["@nuxt/devtools-onboard"]?: typeof import("@nuxt/devtools-onboard").default extends NuxtModule<infer O, any, boolean> ? (typeof import("@nuxt/devtools-onboard").default extends NuxtModule<any, infer D, false> ? D extends { '~input': infer I } ? unknown extends I ? Partial<O> : I : Partial<O> : Partial<O>) | false : Record<string, any> | false
    modules?: (undefined | null | false | NuxtModule<any> | string | [NuxtModule | string, Record<string, any>] | ["@nuxt/devtools-onboard", Exclude<NuxtConfig["@nuxt/devtools-onboard"], boolean>])[],
  }
}
declare module 'nuxt/schema' {
  interface ModuleDependencies {
    ["@nuxt/devtools-onboard"]?: ModuleDependencyMeta<typeof import("@nuxt/devtools-onboard").default extends NuxtModule<infer O> ? (typeof import("@nuxt/devtools-onboard").default extends NuxtModule<any, infer D, false> ? D extends { '~input': infer I } ? unknown extends I ? Partial<O> : I : Partial<O> : Partial<O>) | false : Record<string, unknown>> | false
  }
  interface NuxtOptions {
    /**
     * Configuration for `@nuxt/devtools-onboard`
     * @see https://www.npmjs.com/package/@nuxt/devtools-onboard
     */
    ["@nuxt/devtools-onboard"]: typeof import("@nuxt/devtools-onboard").default extends NuxtModule<infer O, any, boolean> ? (typeof import("@nuxt/devtools-onboard").default extends NuxtModule<any, infer D, false> ? D extends { '~input': infer I } ? unknown extends I ? O : I : O : O) | false : Record<string, any> | false
  }
  interface NuxtConfig {
    /**
     * Configuration for `@nuxt/devtools-onboard`
     * @see https://www.npmjs.com/package/@nuxt/devtools-onboard
     */
    ["@nuxt/devtools-onboard"]?: typeof import("@nuxt/devtools-onboard").default extends NuxtModule<infer O, any, boolean> ? (typeof import("@nuxt/devtools-onboard").default extends NuxtModule<any, infer D, false> ? D extends { '~input': infer I } ? unknown extends I ? Partial<O> : I : Partial<O> : Partial<O>) | false : Record<string, any> | false
    modules?: (undefined | null | false | NuxtModule<any> | string | [NuxtModule | string, Record<string, any>] | ["@nuxt/devtools-onboard", Exclude<NuxtConfig["@nuxt/devtools-onboard"], boolean>])[],
  }
}