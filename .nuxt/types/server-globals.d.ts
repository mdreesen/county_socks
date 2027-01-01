declare global {
  const defineAppConfig: typeof import('../../node_modules/@nuxt/nitro-server/dist/runtime/utils/config.mjs').defineAppConfig
  const useAppConfig: typeof import('nuxt/server').useAppConfig
}
export {}
