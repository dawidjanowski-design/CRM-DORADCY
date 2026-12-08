// Odczyt design-system/tokens.json na potrzeby stron z tokenami
import raw from '../../../design-system/tokens.json'

type Tok = { $value: string; $description?: string; $extensions?: Record<string, unknown> }
const data = raw as unknown as { color: Record<string, Record<string, Tok>>; semantic: Record<string, Tok> }

export const primitives = data.color
export const resolve = (v: string) => v.replace(/\{color\.([a-z]+)\.([0-9]+)\}/g, (_, h: string, s: string) => data.color[h][s].$value)
export const refOf = (v: string) => v.match(/\{color\.([a-z]+)\.([0-9]+)\}/)?.slice(1).join('.') ?? null

export type Semantic = { name: string; value: string; ref: string | null; alphaOf: string | null; desc: string; group: string; shadcn: boolean }
export const semantic: Semantic[] = Object.entries(data.semantic).map(([name, t]) => ({
  name,
  value: resolve(t.$value),
  ref: refOf(t.$value),
  alphaOf: typeof t.$extensions?.['ms.alphaOf'] === 'string' ? refOf(t.$extensions['ms.alphaOf'] as string) : null,
  desc: t.$description ?? '',
  group: String(t.$extensions?.['ms.group'] ?? ''),
  shadcn: Boolean(t.$extensions?.['ms.shadcn']),
}))
export const groups = [...new Set(semantic.map(s => s.group))]

// kontrast WCAG 2.2 (alfa pomijamy: dotyczy tylko tekstów na pełnych kolorach)
const lum = (hex: string) => {
  const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(x => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
export const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) }
export const isText = (name: string) => name.endsWith('foreground')
