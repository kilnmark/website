const siteTitle = 'Kilnmark: the proof travels with the code'
const siteDescription
  = 'Kilnmark runs your checks, signs the result, and stores it in your repository keyed on the git tree hash, so any machine, CI system or agent can verify it and skip work that is already proven.'

export default defineNuxtConfig({
  modules: ['@nuxt/ui'],

  // SPA: a static shell plus client-side rendering.
  ssr: false,

  devtools: { enabled: true },
  telemetry: false,

  css: ['~/assets/css/main.css'],

  colorMode: {
    preference: 'dark',
    fallback: 'dark',
    classSuffix: ''
  },

  // Bundle the icons we use instead of fetching them from the Iconify API.
  icon: {
    clientBundle: { scan: true }
  },

  app: {
    head: {
      title: siteTitle,
      htmlAttrs: { lang: 'en', class: 'dark' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: siteDescription },
        { name: 'theme-color', content: '#0c0a09' },
        { property: 'og:title', content: siteTitle },
        { property: 'og:description', content: siteDescription },
        { property: 'og:site_name', content: 'Kilnmark' },
        { property: 'og:type', content: 'website' },
        // Vanity import path. This is in the static HTML shell, so it is served on
        // every path (with SPA fallback), which is what `go get` needs for
        // kilnmark.dev/kilnmark and every subpackage such as /kilnmark/cmd/kilnmark.
        { name: 'go-import', content: 'kilnmark.dev/kilnmark git https://github.com/kilnmark/kilnmark' },
        {
          name: 'go-source',
          content: 'kilnmark.dev/kilnmark https://github.com/kilnmark/kilnmark https://github.com/kilnmark/kilnmark/tree/main{/dir} https://github.com/kilnmark/kilnmark/blob/main{/dir}/{file}#L{line}'
        }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
    }
  },

  compatibilityDate: '2026-06-30'
})
