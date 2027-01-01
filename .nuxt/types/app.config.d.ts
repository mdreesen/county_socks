
import type { AppConfigInput, CustomAppConfig } from 'nuxt/schema'
import type { Defu } from 'defu'


declare global {
  const defineAppConfig: <C extends AppConfigInput> (config: C) => C
}

type InlineConfig = typeof import('./inline-app-config.json', { with: { type: 'json' } })
type ResolvedAppConfig = Defu<InlineConfig, []>
type IsAny<T> = 0 extends 1 & T ? true : false

type IsMergeable<T> = T extends readonly any[] | ((...args: any[]) => any) ? false : T extends Record<string, any> ? true : false

type ValueOf<T, K> = K extends keyof T ? T[K] : unknown

type MergedAppConfig<Resolved, Custom> = {
  [K in keyof (Resolved & Custom)]: K extends keyof Custom
    ? unknown extends Custom[K]
      ? ValueOf<Resolved, K>
      : IsAny<Custom[K]> extends true
        ? ValueOf<Resolved, K>
        : IsMergeable<Custom[K]> extends true
            ? IsMergeable<ValueOf<Resolved, K>> extends true
              ? MergedAppConfig<ValueOf<Resolved, K>, Custom[K]>
              : Exclude<Custom[K], undefined>
            : Exclude<Custom[K], undefined>
    : ValueOf<Resolved, K>
}

declare module 'nuxt/schema' {
  interface AppConfig extends MergedAppConfig<ResolvedAppConfig, CustomAppConfig> { }
}
declare module '@nuxt/schema' {
  interface AppConfig extends MergedAppConfig<ResolvedAppConfig, CustomAppConfig> { }
}
