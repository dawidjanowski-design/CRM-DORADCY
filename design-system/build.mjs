// Buduje pliki CSS z design-system/tokens.json (jedyne źródło prawdy kolorów):
//   src/styles/colors.css          – zmienne dla prototypu
//   design-system/dist/globals.css – gotowy globals.css dla shadcn/ui + Tailwind v4
//   storybook/src/styles/globals.css – ten sam plik dla Storybooka
// Uruchom: npm run tokens
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const root = new URL('..', import.meta.url)
const tok = JSON.parse(readFileSync(new URL('design-system/tokens.json', root), 'utf8'))

const resolve = v => v.replace(/\{color\.([a-z]+)\.([0-9]+)\}/g, (_, h, s) => {
  const p = tok.color[h]?.[s]
  if (!p) throw new Error(`Brak prymitywu color.${h}.${s}`)
  return p.$value
})

const entries = Object.entries(tok.semantic)
const head = '/* Wygenerowane z design-system/tokens.json przez design-system/build.mjs. Nie edytuj ręcznie. */'

// zmienne pogrupowane jak w tokens.json, z opisem roli
const vars = (indent, withDesc) => {
  const out = []
  let group = ''
  for (const [name, t] of entries) {
    const g = t.$extensions?.['ms.group']
    if (g && g !== group) { out.push(`${indent}/* ${g} */`); group = g }
    const desc = withDesc && t.$description ? ` /* ${t.$description} */` : ''
    out.push(`${indent}--${name}: ${resolve(t.$value)};${desc}`)
  }
  return out
}

// 1. prototyp
writeFileSync(new URL('src/styles/colors.css', root), [head, ':root{', ...vars('  ', false).map(l => l.replace(': ', ':')), '}', ''].join('\n'))

// 2. shadcn/ui + Tailwind v4: :root ze zmiennymi + @theme inline, które robi z nich klasy (bg-primary, text-muted-foreground…)
const extra = entries.filter(([, t]) => !t.$extensions?.['ms.shadcn']).map(([n]) => n)
const globals = [
  head,
  '/* Podmień nim app/globals.css (albo src/index.css) w projekcie shadcn/ui z Tailwindem v4.',
  '   Nazwy z shadcn działają 1:1. Rozszerzenia MS DOS spoza shadcn (' + extra.length + ') opisuje design-system/README.md. */',
  '',
  '@import "tailwindcss";',
  '@import "tw-animate-css";',
  '',
  ':root {',
  '  /* promienie: kontrolki 8 px, karty 12 px (rounded-xl), karta inset 14 px na zewnątrz i 10 px w środku */',
  '  --radius: 0.5rem;',
  ...vars('  ', true),
  '}',
  '',
  '@theme inline {',
  '  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;',
  '  --font-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace;',
  '  --radius-sm: calc(var(--radius) - 4px);',
  '  --radius-md: calc(var(--radius) - 2px);',
  '  --radius-lg: var(--radius);',
  '  --radius-xl: calc(var(--radius) + 4px);',
  ...entries.map(([name]) => `  --color-${name}: var(--${name});`),
  '}',
  '',
  '@layer base {',
  '  * {',
  '    @apply border-border outline-ring;',
  '  }',
  '  body {',
  '    @apply bg-background text-foreground font-sans antialiased;',
  '  }',
  '}',
  '',
]
mkdirSync(new URL('design-system/dist/', root), { recursive: true })
writeFileSync(new URL('design-system/dist/globals.css', root), globals.join('\n'))
// 3. Storybook używa tego samego pliku
if (existsSync(new URL('storybook/src/styles/', root))) writeFileSync(new URL('storybook/src/styles/globals.css', root), globals.join('\n'))

console.log(`colors.css, dist/globals.css i storybook: ${entries.length} tokenów (${extra.length} rozszerzeń poza shadcn)`)
