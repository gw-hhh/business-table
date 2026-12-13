import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'))
const packageEntries = [pkg.main, pkg.module, pkg.types, ...Object.values(pkg.exports['.']), pkg.exports['./style.css'], 'dist/third-party-notices.md']
if (pkg.license === 'MIT') packageEntries.push('LICENSE', 'LICENSE-SCOPE.md')
const npm = process.env.npm_execpath
if (!npm) throw new Error('Run the package audit with npm run audit:package.')
const [packed] = JSON.parse(execFileSync(process.execPath, [npm, 'pack', '--dry-run', '--json', '--ignore-scripts'], { cwd: root, encoding: 'utf8' }))
const packedPaths = new Set(packed.files.map(({ path }) => path))

for (const entry of packageEntries) {
  const path = relative(fileURLToPath(root), fileURLToPath(new URL(entry, root))).replaceAll('\\', '/')
  if (!packedPaths.has(path)) throw new Error(`Package entry missing: ${path}`)
}

for (const path of packedPaths) {
  if (/^(reference|demo|demo-dist)(\/|$)/.test(path)) throw new Error(`Unexpected package path: ${path}`)
}

const require = createRequire(import.meta.url)
const esm = await import(new URL(pkg.module, root).href)
const cjs = require(fileURLToPath(new URL(pkg.main, root)))
if (!esm.BusinessTable || !cjs.BusinessTable) throw new Error('BusinessTable must be exported by the ESM and CommonJS builds.')
console.log(`PACKAGE AUDIT OK: ${packedPaths.size} files; ESM, CommonJS, styles, declarations and notices included`)
