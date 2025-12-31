import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['./app/assets/css/main.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  modules: [
    '@pinia/nuxt'
  ],
  components: [
    {
      path: '~/components',
      // pathPrefix: false,
    },
  ],
  // runtimeConfig: {
  //   apiToken: process.env.API_TOKEN,
  //   public: {
  //     apiURL: process.env.API_URL,
  //   },
  // },
})
