import type { Meta, StoryObj } from '@storybook/react'
import { contrast, groups, isText, primitives, semantic, type Semantic } from './tokens'

/* Tokeny kolorów w semantyce shadcn. Każdy token to zmienna CSS (--muted-foreground)
   i klasa Tailwinda (text-muted-foreground, bg-muted, border-border…). */
const meta: Meta = { title: 'Tokeny/Kolory', parameters: { layout: 'fullscreen', options: { showPanel: false } } }
export default meta

const CARD = '#FFFFFF', BG = '#F9F9F9'
const cls = (t: Semantic) =>
  isText(t.name) ? `text-${t.name}`
    : /border|input|ring|halo/.test(t.name) ? (t.name.startsWith('ring') || t.name.endsWith('halo') ? `ring-${t.name}` : `border-${t.name}`)
    : `bg-${t.name}`

function Ratio({ hex }: { hex: string }) {
  if (hex.length > 7) return <span className="text-muted-foreground">–</span>
  const a = contrast(hex, CARD), b = contrast(hex, BG)
  const ok = Math.min(a, b) >= 4.5
  return (
    <span className={ok ? 'text-success-muted-foreground' : 'text-warning-muted-foreground'} title={`na card ${a.toFixed(2)}, na background ${b.toFixed(2)}`}>
      {a.toFixed(2)} {ok ? 'AA' : '< 4.5'}
    </span>
  )
}

function Row({ t }: { t: Semantic }) {
  const text = isText(t.name)
  return (
    <tr className="border-b border-border align-middle">
      <td className="py-2.5 pr-3 pl-4">
        {text
          ? <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-card text-sm font-semibold" style={{ color: t.value }}>Aa</span>
          : <span className="block size-9 rounded-lg border border-border bg-[repeating-conic-gradient(#eee_0_25%,#fff_0_50%)] bg-[length:10px_10px]"><span className="block size-full rounded-[7px]" style={{ background: t.value }} /></span>}
      </td>
      <td className="py-2.5 pr-3">
        <div className="flex items-center gap-2">
          <code className="font-mono text-[13px] text-foreground">--{t.name}</code>
          {!t.shadcn && <span className="rounded bg-secondary px-1.5 text-[11px] text-secondary-foreground" title="Rozszerzenie MS DOS poza standardowym shadcn">MS DOS</span>}
        </div>
        <div className="mt-0.5 text-xs text-muted-foreground">{t.desc}</div>
      </td>
      <td className="py-2.5 pr-3"><code className="font-mono text-xs text-secondary-foreground">{cls(t)}</code></td>
      <td className="py-2.5 pr-3 font-mono text-xs text-secondary-foreground">{t.value}</td>
      <td className="py-2.5 pr-3 font-mono text-xs text-muted-foreground">{t.ref ?? (t.alphaOf ? `${t.alphaOf} + alfa` : '–')}</td>
      <td className="py-2.5 pr-4 text-xs">{text ? <Ratio hex={t.value} /> : null}</td>
    </tr>
  )
}

function Group({ name }: { name: string }) {
  const rows = semantic.filter(s => s.group === name)
  return (
    <section className="rounded-[14px] bg-muted p-1">
      <h2 className="flex h-9 items-center px-3 text-[13px] font-semibold text-foreground">{name}<span className="ml-2 rounded-full bg-badge px-1.5 text-[11px] text-secondary-foreground">{rows.length}</span></h2>
      <div className="overflow-hidden rounded-[10px] border border-border bg-card">
        {/* stałe szerokości kolumn: tabele wszystkich grup równają się do siebie */}
        <table className="w-full table-fixed text-left text-[13px]">
          <thead>
            <tr className="border-b border-border text-xs text-tertiary-foreground">
              <th className="h-10 w-16 pl-4 font-medium" /><th className="w-[34%] font-medium">Token</th><th className="w-[24%] font-medium">Klasa Tailwind</th><th className="w-[11%] font-medium">Wartość</th><th className="w-[13%] font-medium">Kolor bazowy</th><th className="pr-4 font-medium">Kontrast</th>
            </tr>
          </thead>
          <tbody className="[&>tr:last-child]:border-0">{rows.map(t => <Row key={t.name} t={t} />)}</tbody>
        </table>
      </div>
    </section>
  )
}

export const Semantyczne: StoryObj = {
  name: 'Tokeny semantyczne',
  render: () => (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 bg-background p-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-foreground">Kolory</h1>
        <p className="max-w-2xl text-sm text-secondary-foreground">
          Nazwy z shadcn/ui działają 1:1. Tokeny z plakietką <b>MS DOS</b> to nasze rozszerzenia w tej samej konwencji.
          W komponentach używamy tylko tych tokenów, nigdy wartości hex ani kolorów bazowych.
          Kontrast tekstu liczony na <code className="font-mono">card</code> (#FFF) i <code className="font-mono">background</code> (#F9F9F9); próg WCAG AA to 4.5:1.
        </p>
      </header>
      {groups.map(g => <Group key={g} name={g} />)}
    </div>
  ),
}

export const Bazowe: StoryObj = {
  name: 'Paleta bazowa',
  render: () => (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 bg-background p-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-foreground">Paleta bazowa</h1>
        <p className="max-w-2xl text-sm text-secondary-foreground">Kolory, z których biorą tokeny semantyczne. Nie używamy ich w komponentach; w Figmie są ukryte w pickerach.</p>
      </header>
      {Object.entries(primitives).map(([hue, steps]) => (
        <section key={hue} className="flex flex-col gap-2">
          <h2 className="text-[13px] font-semibold text-foreground">{hue}</h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(112px,1fr))] gap-2">
            {Object.entries(steps).map(([step, t]) => (
              <div key={step} className="overflow-hidden rounded-[10px] border border-border bg-card">
                <div className="h-14" style={{ background: t.$value }} />
                <div className="px-2.5 py-2">
                  <div className="font-mono text-xs text-foreground">{hue}.{step}</div>
                  <div className="font-mono text-[11px] text-muted-foreground">{t.$value}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
}
