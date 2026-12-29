// Generates src/design/noslabz/tokens.css from tokens.json (the noslabz design system's source of
// every value): CSS variables for both themes, @font-face rules for the self-hosted fonts, and the
// type classes (display-xl ... spec) that bundle.css expects. Re-run after updating tokens.json:
//   node scripts/build-noslabz-tokens.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'design', 'noslabz')
const t = JSON.parse(readFileSync(join(dir, 'tokens.json'), 'utf8'))

const colors = t.color.tokens
const resolve = (v, theme) => {
  if (typeof v === 'string') {
    const m = /^\{(.+)\}$/.exec(v)
    if (m) return `var(--${m[1]})`
    return v
  }
  return v[theme]
}
const colorBlock = (theme) => colors.map((c) => `  --${c.name}: ${resolve(c.value, theme)};`).join('\n')

const scalar = ['spacing', 'radius', 'stroke', 'size', 'layout']
  .flatMap((g) => t[g].tokens)
  .map((x) => `  --${x.name}: ${x.value};`)
  .join('\n')

const fonts = t.type.fonts
  .map(
    (f) =>
      `@font-face {\n  font-family: "${f.family}";\n  src: url("./${f.file}") format("woff2");\n  font-weight: ${f.weight};\n  font-style: ${f.style};\n  font-display: swap;\n}`,
  )
  .join('\n')

const typeClasses = t.type.groups
  .flatMap((g) =>
    g.styles.map((s) => {
      const fam = g.family === 'mono' ? 'var(--font-mono)' : 'var(--font-sans)'
      const ls = s.letterSpacing ? `\n  letter-spacing: ${s.letterSpacing};` : ''
      return `.${s.name} {\n  font-family: ${fam};\n  font-size: var(--type-${s.name});\n  line-height: ${s.lineHeight};\n  font-weight: ${s.fontWeight};${ls}\n}`
    }),
  )
  .join('\n')
const typeSizes = t.type.groups.flatMap((g) => g.styles.map((s) => `  --type-${s.name}: ${s.fontSize};`)).join('\n')

const css = `/* Generated from tokens.json by scripts/build-noslabz-tokens.mjs. Do not edit by hand. */
${fonts}

:root {
  color-scheme: light;
${colorBlock('light')}
  --font-sans: ${t.type.families.sans};
  --font-mono: ${t.type.families.mono};
${scalar}
${typeSizes}
}

/* Dark: a complete alternative theme. Follows the system unless the page forces light. */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;
${colorBlock('dark').replace(/^/gm, '  ')}
  }
}
:root[data-theme="dark"] {
  color-scheme: dark;
${colorBlock('dark')}
}

/* Under 720px the page margin is space-4. */
@media (max-width: 45em) {
  :root { --page-margin: var(--space-4); }
}

${typeClasses}

/* Display sizes step down on phones so a headline fits a 360px screen. */
@media (max-width: 45em) {
  :root {
    --type-display-xl: 56px;
    --type-display-lg: 44px;
    --type-display-md: 32px;
    --type-numeral: 44px;
  }
}
`
writeFileSync(join(dir, 'tokens.css'), css)
console.log(`wrote ${join(dir, 'tokens.css')} (${css.length} bytes, ${colors.length} colors)`)
