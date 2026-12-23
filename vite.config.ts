import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { SITE_URL, notFoundPage, pages, profileLinks, type PageSeo } from './src/data/seo.ts'

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Descrive a Google chi è il titolare del sito e quali sono i suoi profili. */
const person = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#riccardo-cardia`,
  name: 'Riccardo Cardia',
  jobTitle: 'Full Stack Web Developer',
  url: `${SITE_URL}/`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Cagliari',
    addressRegion: 'Sardegna',
    addressCountry: 'IT',
  },
  sameAs: Object.values(profileLinks),
}

/** Dati strutturati della pagina: il titolare nella home, il servizio offerto nelle pagine dei servizi. */
function structuredData(page: PageSeo): object | null {
  if (page.path === '/') return person
  if (!page.service) return null
  return {
    '@type': 'Service',
    name: page.service.name,
    serviceType: page.service.name,
    description: page.description,
    url: SITE_URL + page.path,
    areaServed: { '@type': 'City', name: 'Cagliari' },
    audience: { '@type': 'Audience', audienceType: page.service.audience },
    provider: person,
  }
}

function seoTags(page: PageSeo): string {
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  const tags = [`<title>${title}</title>`, `<meta name="description" content="${description}" />`]

  if (page === notFoundPage) {
    tags.push('<meta name="robots" content="noindex" />')
  } else {
    const url = SITE_URL + page.path
    tags.push(
      `<link rel="canonical" href="${url}" />`,
      '<meta property="og:type" content="website" />',
      '<meta property="og:locale" content="it_IT" />',
      '<meta property="og:site_name" content="Riccardo Dev" />',
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${SITE_URL}/og-image.png" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta name="twitter:card" content="summary_large_image" />',
    )
  }
  const data = structuredData(page)
  if (data) {
    const json = JSON.stringify({ '@context': 'https://schema.org', ...data })
    tags.push(`<script type="application/ld+json">${json}</script>`)
  }
  return tags.join('\n  ')
}

const SEO_PLACEHOLDER = '<!-- seo -->'

/**
 * Durante la build scrive un file HTML per ogni pagina (es. dist/projects/index.html),
 * con titolo e descrizione propri, più 404.html, robots.txt e sitemap.xml.
 * Con `npm run dev` ogni pagina riceve i dati della home, poi corretti da Layout.tsx.
 */
function seoFiles(): Plugin {
  let outDir = 'dist'
  let isBuild = false
  return {
    name: 'seo-files',
    configResolved(config) {
      outDir = join(config.root, config.build.outDir)
      isBuild = config.command === 'build'
    },
    transformIndexHtml(html) {
      // In build il segnaposto resta nel file: lo sostituisce closeBundle, pagina per pagina.
      return isBuild ? html : html.replace(SEO_PLACEHOLDER, () => seoTags(pages[0]))
    },
    closeBundle() {
      if (!isBuild) return
      const template = readFileSync(join(outDir, 'index.html'), 'utf8')
      if (!template.includes(SEO_PLACEHOLDER)) {
        throw new Error(`index.html non contiene più il segnaposto ${SEO_PLACEHOLDER}`)
      }
      const render = (page: PageSeo) => template.replace(SEO_PLACEHOLDER, () => seoTags(page))

      for (const page of pages) {
        const dir = join(outDir, page.path)
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), render(page))
      }
      writeFileSync(join(outDir, '404.html'), render(notFoundPage))
      writeFileSync(
        join(outDir, 'robots.txt'),
        `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      )
      const urls = pages.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc></url>`).join('\n')
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seoFiles()],
})
