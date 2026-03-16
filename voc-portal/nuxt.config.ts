// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/eslint',
    '@nuxt/icon',
    '@unocss/nuxt',
    '@pinia/nuxt', //添加pinia模块
    'pinia-plugin-persistedstate/nuxt', // 添加持久化插件
  ],
  css: ['~/assets/scss/index.scss'],
  devServer: {
    port: 8080,
  },
})
