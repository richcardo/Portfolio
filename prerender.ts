import { rmSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import react from '@vitejs/plugin-react'
import { build } from 'vite'

type RenderPage = (path: string) => string

/** Compila src/entry-server.tsx per Node e restituisce la funzione che produce l'HTML di una pagina. */
export async function loadRenderPage(root: string): Promise<RenderPage> {
  const outDir = join(root, 'node_modules/.tmp/prerender')
  rmSync(outDir, { recursive: true, force: true })
  await build({
    root,
    // Senza vite.config.ts, altrimenti questa build farebbe ripartire il plugin che la sta eseguendo
    configFile: false,
    logLevel: 'warn',
    plugins: [react()],
    build: { ssr: 'src/entry-server.tsx', outDir, copyPublicDir: false },
  })
  const entry = (await import(pathToFileURL(join(outDir, 'entry-server.js')).href)) as { renderPage: RenderPage }
  return entry.renderPage
}

const textOf = (html: string) => html.replace(/<[^>]+>/g, '').trim()

/** Testo di tutti gli H1 presenti nell'HTML. */
export const headingsOf = (html: string) =>
  [...html.matchAll(/<h1[^>]*>(.*?)<\/h1>/gs)].map((match) => textOf(match[1]))

/**
 * Interrompe la build se una pagina non è leggibile senza JavaScript o ha meta tag ripetuti.
 * `notFoundHeading` è l'H1 della pagina 404: compare se un indirizzo di src/i18n/paths.ts non ha una route in AppRoutes.tsx.
 */
export function assertReadableWithoutJavaScript(path: string, html: string, notFoundHeading: string) {
  const problems: string[] = []

  const headings = headingsOf(html)
  if (headings.length !== 1 || !headings[0]) problems.push(`deve avere un solo H1, trovati: ${headings.length}`)
  else if (headings[0] === notFoundHeading) problems.push('mostra la pagina 404: manca la route in src/AppRoutes.tsx')

  // Gli elementi aria-hidden sono decorativi e possono partire invisibili
  const invisible = [...html.matchAll(/<[a-z][^>]*style="[^"]*opacity:0[;"][^>]*>/g)].filter(
    ([tag]) => !tag.includes('aria-hidden="true"'),
  )
  if (invisible.length > 0) problems.push(`ha elementi invisibili (opacity:0), il primo è ${invisible[0][0]}`)

  const uniqueTags = { title: /<title>/g, description: /<meta name="description"/g, canonical: /<link rel="canonical"/g }
  for (const [name, pattern] of Object.entries(uniqueTags)) {
    const count = html.match(pattern)?.length ?? 0
    if (count !== 1) problems.push(`deve avere un solo tag ${name}, trovati: ${count}`)
  }

  if (problems.length > 0) throw new Error(`Pagina ${path}: ${problems.join('; ')}`)
}
