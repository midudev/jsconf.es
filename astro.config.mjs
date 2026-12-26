// @ts-check
import { defineConfig } from 'astro/config'
import vercel from '@astrojs/vercel'
import tailwindcss from '@tailwindcss/vite'
import sitemap from '@astrojs/sitemap'
import react from '@astrojs/react'

// https://astro.build/config
export default defineConfig({
  site: 'https://www.jsconf.es',
  output: 'server',
  integrations: [sitemap({
    filter: url => !/\/(certificado|gracias|404)\/?$/.test(url),
    serialize(item) {
      if (new URL(item.url).pathname !== '/') item.url = item.url.replace(/\/$/, '')
      return item
    },
  }), react()],
  adapter: vercel(),
  vite: {
    plugins: [tailwindcss()],
  },
})
