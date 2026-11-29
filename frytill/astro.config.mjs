import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://www.frytill.com',
  trailingSlash: 'never',
  build: { format: 'directory' },
})
