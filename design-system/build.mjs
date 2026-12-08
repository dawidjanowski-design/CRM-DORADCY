// Buduje src/styles/colors.css z design-system/tokens.json (jedyne źródło prawdy kolorów).
// Uruchom: node design-system/build.mjs  (albo npm run tokens)
import { readFileSync, writeFileSync } from 'node:fs'

const root = new URL('..', import.meta.url)
const tok = JSON.parse(readFileSync(new URL('design-system/tokens.json', root), 'utf8'))

const resolve = v => v.replace(/\{color\.([a-z]+)\.([0-9]+)\}/g, (_, h, s) => {
  const p = tok.color[h]?.[s]
  if (!p) throw new Error(`Brak prymitywu color.${h}.${s}`)
  return p.$value
})

const out = ['/* Wygenerowane z design-system/tokens.json przez design-system/build.mjs. Nie edytuj ręcznie. */', ':root{']
let group = ''
for (const [name, t] of Object.entries(tok.semantic)) {
  const g = t.$extensions?.['ms.group']
  if (g && g !== group) { out.push(`  /* ${g} */`); group = g }
  out.push(`  --${name}:${resolve(t.$value)};`)
}
out.push('}', '')
writeFileSync(new URL('src/styles/colors.css', root), out.join('\n'))
console.log(`colors.css: ${Object.keys(tok.semantic).length} tokenów`)
