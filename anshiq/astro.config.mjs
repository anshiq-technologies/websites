import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://www.anshiq.co.uk',
  trailingSlash: 'never',
  build: { format: 'directory' },
})
