// Writes the rendered page into dist/index.html, so it reads without JavaScript,
// and preloads the typeface so the headline does not reflow.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const { render } = await import('../dist-ssr/entry-server.js')
const base = process.env.SITE_BASE ?? '/profile/'
const font = readdirSync('dist/assets').find((f) => /^schibsted-grotesk-latin-wght-normal.*\.woff2$/.test(f))
if (!font) throw new Error('Schibsted Grotesk latin file not found in dist/assets')

const html = readFileSync('dist/index.html', 'utf8')
if (!html.includes('<!--app-->')) throw new Error('index.html lost its <!--app--> placeholder')

writeFileSync(
  'dist/index.html',
  html
    .replace('<!--app-->', () => render())
    // Vite has already added the base path; link previews need the full address.
    .replace(`content="${base}og.png"`, `content="${process.env.SITE_URL ?? ''}${base}og.png"`)
    .replace('</title>', `</title>\n    <link rel="preload" as="font" type="font/woff2" href="${base}assets/${font}" crossorigin />`),
)
rmSync('dist-ssr', { recursive: true })
