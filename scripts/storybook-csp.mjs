// Adds a Content Security Policy to the built Storybook pages. GitHub Pages cannot send
// HTTP headers, so the policy is a <meta> tag. Each inline script is allowed by its
// SHA-256 hash, so only scripts from this build can run. Styles allow inline CSS, because
// Storybook writes some styles at runtime. This policy applies to the Storybook site only.
// The app and the package keep the strict policy. See docs/adr/0001-storybook-csp.md.
import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const outDir = process.argv[2] ?? 'storybook-static'
const PAGES = ['index.html', 'iframe.html']

// An inline script has no src attribute. Its body is hashed exactly as the browser reads it.
const INLINE_SCRIPT = /<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g

for (const page of PAGES) {
  const file = join(outDir, page)
  const html = await readFile(file, 'utf8')

  const scriptHashes = [...html.matchAll(INLINE_SCRIPT)].map(
    (match) => `'sha256-${createHash('sha256').update(match[1], 'utf8').digest('base64')}'`,
  )
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${scriptHashes.join(' ')}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ')

  if (html.split('<head>').length !== 2) {
    throw new Error(`${file} must contain exactly one <head> element`)
  }
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy}">`
  await writeFile(file, html.replace('<head>', `<head>\n    ${meta}`), 'utf8')
  console.log(`CSP added to ${file}: ${scriptHashes.length} inline script hash(es)`)
}
