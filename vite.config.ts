import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { assertReadableWithoutJavaScript, headingsOf, loadRenderPage } from './prerender.ts'
import { SITE_URL, findPageSeo, notFoundPage, pages, profileLinks, type PageSeo } from './src/data/seo.ts'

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
const EMPTY_ROOT = '<div id="root"></div>'

/**
 * Durante la build scrive un file HTML per ogni pagina (es. dist/projects/index.html),
 * con titolo, descrizione e contenuto propri, più 404.html, robots.txt e sitemap.xml.
 * Il contenuto è l'HTML prodotto da React: si legge anche senza eseguire JavaScript.
 * Con `npm run dev` ogni pagina riceve i dati della home, poi corretti da Layout.tsx.
 */
function seoFiles(): Plugin {
  let root = '.'
  let outDir = 'dist'
  let isBuild = false
  return {
    name: 'seo-files',
    configResolved(config) {
      root = config.root
      outDir = join(config.root, config.build.outDir)
      isBuild = config.command === 'build'
    },
    transformIndexHtml(html) {
      // In build il segnaposto resta nel file: lo sostituisce closeBundle, pagina per pagina.
      return isBuild ? html : html.replace(SEO_PLACEHOLDER, () => seoTags(pages[0]))
    },
    configurePreviewServer(server) {
      // Come Vercel: ogni pagina riceve il proprio file HTML, gli altri indirizzi 404.html con stato 404.
      // Senza questa regola `npm run preview` risponde sempre con l'HTML della home.
      server.middlewares.use((request, response, next) => {
        const { pathname } = new URL(request.url ?? '/', 'http://localhost')
        const isFile = /\.[a-z0-9]+$/i.test(pathname)
        if (isFile) return next()
        const page = findPageSeo(pathname)
        if (page === notFoundPage) {
          response.writeHead(404, { 'Content-Type': 'text/html' })
          response.end(readFileSync(join(outDir, '404.html')))
          return
        }
        request.url = join(page.path, 'index.html')
        next()
      })
    },
    async closeBundle() {
      if (!isBuild) return
      const template = readFileSync(join(outDir, 'index.html'), 'utf8')
      for (const placeholder of [SEO_PLACEHOLDER, EMPTY_ROOT]) {
        if (!template.includes(placeholder)) throw new Error(`index.html non contiene più ${placeholder}`)
      }
      const renderPage = await loadRenderPage(root)
      const render = (page: PageSeo) =>
        template
          .replace(SEO_PLACEHOLDER, () => seoTags(page))
          .replace(EMPTY_ROOT, () => `<div id="root">${renderPage(page.path)}</div>`)

      const notFoundHtml = render(notFoundPage)
      const [notFoundHeading] = headingsOf(notFoundHtml)

      for (const page of pages) {
        const html = render(page)
        assertReadableWithoutJavaScript(page.path, html, notFoundHeading)
        const dir = join(outDir, page.path)
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), html)
      }
      writeFileSync(join(outDir, '404.html'), notFoundHtml)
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
