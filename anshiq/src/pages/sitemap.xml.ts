// sitemap.xml: every public page, for Google and Bing
const pages = import.meta.glob('./**/*.astro', { eager: false })
import { SERVICES, SOLUTIONS, INSIGHTS } from '../data/site'
export function GET() {
  const base = 'https://www.anshiq.co.uk'
  const paths = Object.keys(pages)
    .map((p) => p.replace(/^\.\//, '').replace(/\.astro$/, '').replace(/(^|\/)index$/, ''))
    .filter((p) => !p.includes('[') && p !== '404')
    .concat(SERVICES.map((s) => `services/${s.slug}`), SOLUTIONS.map((s) => `solutions/${s.slug}`), INSIGHTS.map((a) => `insights/${a.slug}`))
  const today = new Date().toISOString().slice(0, 10)
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${base}/${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } })
}
