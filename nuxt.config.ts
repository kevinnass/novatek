export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/image',
    '@nuxtjs/google-fonts',
    '@nuxt/icon',
    '@nuxtjs/sitemap',
    '@nuxtjs/plausible',
    '@nuxt/eslint',
  ],

  css: ['~/assets/css/main.css'],

  typescript: {
    strict: true,
    typeCheck: false,
  },

  runtimeConfig: {
    brevoApiKey: process.env.BREVO_API_KEY || '',
    contactToEmail: process.env.CONTACT_TO_EMAIL || '',
    contactFromEmail: process.env.CONTACT_FROM_EMAIL || '',
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://novatek.example',
      plausibleDomain: process.env.NUXT_PUBLIC_PLAUSIBLE_DOMAIN || '',
    },
  },

  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://novatek.example',
    name: 'NOVATEK',
  },

  sitemap: {
    exclude: ['/mentions-legales', '/politique-de-confidentialite'],
  },

  plausible: {
    enabled: Boolean(process.env.NUXT_PUBLIC_PLAUSIBLE_DOMAIN),
    domain: process.env.NUXT_PUBLIC_PLAUSIBLE_DOMAIN || undefined,
    autoPageviews: true,
  },

  googleFonts: {
    families: {
      'Space Grotesk': [600, 700],
      Inter: [400, 500],
      'JetBrains Mono': [400, 500],
    },
    display: 'swap',
    subsets: ['latin'],
    download: true,
    inject: true,
    preload: true,
  },

  icon: {
    mode: 'svg',
    collections: ['lucide'],
  },

  image: {
    format: ['avif', 'webp'],
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'fr',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0A1B2A' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/logo/favicon-32.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/logo/apple-touch-icon-180.png' },
      ],
    },
  },

  routeRules: {
    '/**': {
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
        'X-Frame-Options': 'SAMEORIGIN',
      },
    },
  },
})
