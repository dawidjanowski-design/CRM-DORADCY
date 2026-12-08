import type { Meta, StoryObj } from '@storybook/react'
import { Plus, Trash2, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'

/* Stany interakcji: spoczynek, hover, wybrany, focus, wyłączony.
   Hover i focus są tu wymuszone klasami, żeby było je widać obok siebie; w komponentach działają same. */
const meta: Meta = { title: 'Tokeny/Stany', parameters: { layout: 'fullscreen', options: { showPanel: false } } }
export default meta

const ROWS: { el: string; rest: string; hover: string; active: string; focus: string }[] = [
  { el: 'Przycisk główny', rest: 'bg-primary', hover: 'bg-primary-hover', active: 'wciśnięcie: scale .96', focus: 'outline ring 2 px, odsunięty 2 px' },
  { el: 'Przycisk outline, pigułka filtra, wiersz tabeli', rest: 'bg-card + border-input', hover: 'bg-outline-hover', active: 'wiersz zaznaczony: bg-highlight-muted', focus: 'outline ring' },
  { el: 'Przycisk ghost, nawigacja, ikona', rest: 'przezroczysty, text-tertiary-foreground', hover: 'bg-accent + text-accent-foreground', active: 'bg-accent-active', focus: 'outline ring' },
  { el: 'Aktywny filtr', rest: 'bg-highlight-muted + border-highlight-border', hover: 'bg-highlight-muted-hover', active: '–', focus: 'outline ring' },
  { el: 'Pole formularza', rest: 'bg-card + border-input', hover: '–', active: '–', focus: 'border-ring + ring-4 ring-ring-halo' },
  { el: 'Pole z błędem', rest: 'border-destructive', hover: '–', active: '–', focus: 'ring-4 ring-destructive-halo' },
  { el: 'Ciemny pasek (toast, zaznaczenie)', rest: 'bg-primary + text-primary-muted-foreground', hover: 'bg-primary-accent', active: 'bg-primary-accent-active', focus: 'outline ring-inverse' },
]

const Cell = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="flex flex-col items-start gap-2">
    <span className="text-xs text-muted-foreground">{label}</span>
    {children}
  </div>
)

export const Tabela: StoryObj = {
  name: 'Stany interakcji',
  render: () => (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 bg-background p-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-foreground">Stany interakcji</h1>
        <p className="max-w-2xl text-sm text-secondary-foreground">Każdy stan to token, nie przezroczystość. Wyłączone kontrolki: <code className="font-mono">opacity: .45</code>, bez hovera. Hover tylko na urządzeniach z kursorem.</p>
      </header>

      <section className="rounded-[14px] bg-muted p-1">
        <h2 className="flex h-9 items-center px-3 text-[13px] font-semibold">Tokeny stanów</h2>
        <div className="overflow-hidden rounded-[10px] border border-border bg-card">
          <table className="w-full text-left text-[13px]">
            <thead><tr className="border-b border-border text-xs text-tertiary-foreground">{['Element', 'Spoczynek', 'Hover', 'Aktywny / wybrany', 'Focus'].map(h => <th key={h} className="h-10 px-3 font-medium">{h}</th>)}</tr></thead>
            <tbody className="[&>tr:last-child]:border-0">
              {ROWS.map(r => (
                <tr key={r.el} className="border-b border-border align-top">
                  <td className="px-3 py-3 font-medium text-foreground">{r.el}</td>
                  {[r.rest, r.hover, r.active, r.focus].map((v, i) => <td key={i} className="px-3 py-3 font-mono text-xs text-secondary-foreground">{v}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-[13px] font-semibold">Na żywo</h2>
        <div className="grid grid-cols-5 gap-6 rounded-[14px] border border-border bg-card p-6">
          <Cell label="Spoczynek"><Button><Plus />Utwórz</Button></Cell>
          <Cell label="Hover"><Button className="bg-primary-hover"><Plus />Utwórz</Button></Cell>
          <Cell label="Wciśnięty"><Button className="scale-[.96]"><Plus />Utwórz</Button></Cell>
          <Cell label="Focus"><Button className="outline-2 outline-offset-2 outline-ring"><Plus />Utwórz</Button></Cell>
          <Cell label="Wyłączony"><Button disabled><Plus />Utwórz</Button></Cell>

          <Cell label="Spoczynek"><Button variant="outline">Eksportuj</Button></Cell>
          <Cell label="Hover"><Button variant="outline" className="bg-outline-hover">Eksportuj</Button></Cell>
          <Cell label="Wciśnięty"><Button variant="outline" className="scale-[.96]">Eksportuj</Button></Cell>
          <Cell label="Focus"><Button variant="outline" className="outline-2 outline-offset-2 outline-ring">Eksportuj</Button></Cell>
          <Cell label="Wyłączony"><Button variant="outline" disabled>Eksportuj</Button></Cell>

          <Cell label="Spoczynek"><Button variant="ghost">Wyczyść</Button></Cell>
          <Cell label="Hover"><Button variant="ghost" className="bg-accent text-accent-foreground">Wyczyść</Button></Cell>
          <Cell label="Wybrany"><Button variant="ghost" className="bg-accent-active text-accent-foreground">Wyczyść</Button></Cell>
          <Cell label="Focus"><Button variant="ghost" className="outline-2 outline-offset-2 outline-ring">Wyczyść</Button></Cell>
          <Cell label="Wyłączony"><Button variant="ghost" disabled>Wyczyść</Button></Cell>

          <Cell label="Spoczynek"><Button variant="destructive"><Trash2 />Usuń</Button></Cell>
          <Cell label="Hover"><Button variant="destructive" className="bg-destructive-muted"><Trash2 />Usuń</Button></Cell>
          <Cell label="Aktywny filtr"><span className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-highlight-border bg-highlight-muted px-2.5 text-[13px] font-medium text-highlight-foreground">Tylko moje<X className="size-3.5" /></span></Cell>
          <Cell label="Filtr, hover"><span className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-highlight-border bg-highlight-muted-hover px-2.5 text-[13px] font-medium text-highlight-foreground">Tylko moje<X className="size-3.5" /></span></Cell>
          <Cell label="Plakietka"><Badge variant="success" dot>Udany</Badge></Cell>

          <Cell label="Pole"><Input placeholder="Szukaj po ID Optima" className="w-44" /></Cell>
          <Cell label="Pole, focus"><Input defaultValue="004218" className="w-44 border-ring ring-4 ring-ring-halo" /></Cell>
          <Cell label="Pole z błędem"><Input defaultValue="D-017" aria-invalid className="w-44" /></Cell>
          <Cell label="Checkbox"><div className="flex gap-3"><Checkbox /><Checkbox defaultChecked /></div></Cell>
          <Cell label="Wyłączone"><Input disabled placeholder="Niedostępne" className="w-44" /></Cell>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-[13px] font-semibold">Ciemny pasek zaznaczenia</h2>
        <div className="flex w-fit items-center gap-1 rounded-xl bg-primary p-1 text-[13px] text-primary-foreground shadow-lg">
          <span className="pr-1 pl-2.5 text-primary-muted-foreground"><b className="text-primary-foreground">3</b> zaznaczone</span>
          <span className="mx-1 h-4 w-px bg-primary-border" />
          <button className="h-8 rounded-lg px-2.5 text-primary-foreground/90 hover:bg-primary-accent">Eksportuj</button>
          <button className="h-8 rounded-lg bg-primary-accent px-2.5">Masowa aktualizacja (hover)</button>
          <button className="h-8 rounded-lg px-2.5 text-destructive-inverse hover:bg-destructive/20">Usuń</button>
        </div>
      </section>
    </div>
  ),
}
