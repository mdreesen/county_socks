type SchemaAppConfig = {}
type SchemaAppConfigInput = {}

declare module 'nuxt/schema' {
  interface CustomAppConfig extends SchemaAppConfig {}
  interface AppConfigInput extends SchemaAppConfigInput {}
}
declare module '@nuxt/schema' {
  interface CustomAppConfig extends SchemaAppConfig {}
  interface AppConfigInput extends SchemaAppConfigInput {}
}

export {}
