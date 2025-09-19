// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  icon: {
    mode: "css",
    cssLayer: "base",
  },
  lucide: {
    namePrefix: "Icon",
  },
  modules: [
    "@nuxt/content",
    "@nuxt/icon",
    "nuxt-lucide-icons",
    "@nuxtjs/google-fonts",
    "@nuxt/image",
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  css: [
    "~/assets/css/fonts.css",
    "~/assets/css/main.css",
    "~/assets/css/animations.css",
  ],
});