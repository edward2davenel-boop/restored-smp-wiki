// Copies the built static site (dist/client) into docs/ so GitHub Pages can
// serve it from the main branch without a GitHub Actions workflow.
import { cpSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const from = fileURLToPath(new URL('../dist/client', import.meta.url))
const to = fileURLToPath(new URL('../docs', import.meta.url))

rmSync(to, { recursive: true, force: true })
cpSync(from, to, { recursive: true })
// Tells GitHub Pages to serve the files as-is, without Jekyll.
writeFileSync(`${to}/.nojekyll`, '')
console.log('docs/ mis à jour depuis dist/client')
void root
