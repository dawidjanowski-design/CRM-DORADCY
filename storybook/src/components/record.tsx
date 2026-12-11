import * as React from 'react'
import { cn } from '@/lib/utils'
import { AlertCircle, ChevronDown, Info } from 'lucide-react'

/* Karta rekordu (klient, emitent, emisja): Figma ERP-UI, sekcja „Klient, emitent, emisja”; w prototypie src/components/Record.tsx.
   Układ: główna kolumna z nagłówkiem rekordu, metrykami, zakładkami i treścią + panel szczegółów 320 px po prawej.
   Typografia: nazwa 20/28, liczby w metrykach 20/28 semibold, treść 13/16, etykiety i podpisy 12/16. */

export const EMPTY = 'Brak w rekordzie'
/** Wartość z ERP: puste pole jako „Brak w rekordzie” (nic nie dopisujemy) */
export const Val = ({ v }: { v: React.ReactNode | null | undefined }) => v == null || v === '' ? <span className="text-subtle-foreground">{EMPTY}</span> : <>{v}</>

/** Układ karty rekordu: główna kolumna + panel szczegółów; poniżej 1100 px panel schodzi pod treść */
export function RecordLayout({ children, side, className }: { children: React.ReactNode; side: React.ReactNode; className?: string }) {
  return (
    <div className={cn('grid grid-cols-[minmax(0,1fr)_320px] max-[1100px]:grid-cols-1', className)}>
      <div className="flex min-w-0 flex-col gap-4 px-5 pt-5 pb-8">{children}</div>
      <aside aria-label="Szczegóły" className="min-w-0 border-l border-border max-[1100px]:border-t max-[1100px]:border-l-0">{side}</aside>
    </div>
  )
}

/** Kafel rekordu (emitent, emisja) zamiast awatara: 56 px, promień 14 */
export function RecordTile({ icon, tone }: { icon: React.ReactNode; tone?: 'violet' }) {
  return <span aria-hidden="true" className={cn('grid size-14 shrink-0 place-items-center rounded-[14px] [&>svg]:size-6', tone === 'violet' ? 'bg-tag-violet text-tag-violet-foreground' : 'bg-secondary text-tertiary-foreground')}>{icon}</span>
}

/** Nagłówek rekordu: awatar lub kafel, okruszek (np. emitent), nazwa 20/28 ze stanami, linia kontaktu, podpis źródła */
export function RecordHeader({ lead, crumb, title, tags, meta, sub }: {
  lead: React.ReactNode; crumb?: React.ReactNode; title: string; tags?: React.ReactNode; meta?: { icon: React.ReactNode; text: React.ReactNode }[]; sub?: React.ReactNode
}) {
  return (
    <header className="flex min-w-0 items-center gap-4">
      {lead}
      <div className="flex min-w-0 flex-col gap-1.5">
        {crumb && <div className="flex items-center gap-1.5 text-[13px] font-medium text-highlight-foreground [&>svg]:size-3.5">{crumb}</div>}
        <div className="flex flex-wrap items-center gap-2.5"><h2 className="text-xl leading-7 font-semibold tracking-[-.01em] text-foreground">{title}</h2>{tags}</div>
        {meta && (
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-tertiary-foreground">
            {meta.map((m, i) => <span key={i} className="inline-flex items-center gap-1.5 [&>svg]:size-3.5 [&>svg]:text-subtle-foreground">{m.icon}{m.text}</span>)}
          </div>
        )}
        {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
      </div>
    </header>
  )
}

/** Rząd metryk w karcie inset: etykieta 12, liczba 20/28, podpis 12; `wide` daje pierwszej kolumnie stałą szerokość na długą kwotę */
export function MetricRow({ items, wide }: { items: { label: string; value: React.ReactNode; sub?: React.ReactNode; muted?: boolean }[]; wide?: number }) {
  return (
    <div className="grid divide-x divide-border max-sm:grid-cols-1! max-sm:divide-x-0 max-sm:divide-y"
      style={{ gridTemplateColumns: wide ? `${wide}px repeat(${items.length - 1}, minmax(0,1fr))` : `repeat(${items.length}, minmax(0,1fr))` }}>
      {items.map(m => (
        <div key={m.label} className="flex min-w-0 flex-col gap-1 px-4 py-3.5">
          <span className="text-xs text-muted-foreground">{m.label}</span>
          <span className={cn('truncate text-xl leading-7 font-semibold tracking-[-.01em] tabular-nums', m.muted ? 'text-subtle-foreground' : 'text-foreground')}>{m.value}</span>
          {m.sub && <span className="text-xs text-muted-foreground">{m.sub}</span>}
        </div>
      ))}
    </div>
  )
}

const DOT: Record<string, string> = { blue: 'bg-chart-1', green: 'bg-tag-green-accent', gray: 'bg-input-strong' }
/** Skład kwoty: pasek 6 px z segmentami proporcjonalnymi do wartości + legenda z kwotami */
export function CompositionBar({ parts }: { parts: { label: string; value: string; amount: number; color: 'blue' | 'green' | 'gray' }[] }) {
  const sum = parts.reduce((s, p) => s + p.amount, 0) || 1
  return (
    <div className="mt-1.5 flex flex-col gap-1.5">
      <div aria-hidden="true" className="flex h-1.5 gap-0.5 overflow-hidden rounded-full bg-secondary">
        {parts.filter(p => p.amount > 0).map(p => <i key={p.label} className={cn('block min-w-1', DOT[p.color])} style={{ flexGrow: p.amount / sum }} />)}
      </div>
      {parts.map(p => (
        <span key={p.label} className="flex items-center gap-1.5 text-xs text-tertiary-foreground">
          <i className={cn('size-2 shrink-0 rounded-full', DOT[p.color])} />{p.label}<b className="ml-auto font-medium text-foreground tabular-nums">{p.value}</b>
        </span>
      ))}
    </div>
  )
}

/** Zakładki rekordu: podkreślenie 2 px, 40 px wysokości, licznik w pigułce; strzałki przenoszą fokus */
export function RecordTabs({ tabs, value, onChange }: { tabs: { id: string; label: string; count?: React.ReactNode }[]; value: string; onChange: (id: string) => void }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const i = tabs.findIndex(t => t.id === value)
    onChange(tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length].id)
    requestAnimationFrame(() => ref.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus())
  }
  return (
    <div ref={ref} role="tablist" onKeyDown={onKey} className="flex gap-4 overflow-x-auto border-b border-border [scrollbar-width:none]">
      {tabs.map(t => (
        <button key={t.id} type="button" role="tab" aria-selected={t.id === value} tabIndex={t.id === value ? 0 : -1} onClick={() => onChange(t.id)}
          className="inline-flex h-10 shrink-0 items-center gap-1.5 text-[13px] font-medium whitespace-nowrap text-muted-foreground shadow-[inset_0_-2px_0_transparent] transition-[color,box-shadow] outline-none hover:text-foreground focus-visible:rounded-md focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-selected:text-foreground aria-selected:shadow-[inset_0_-2px_0_var(--color-foreground)]">
          {t.label}{t.count !== undefined && <span className="rounded-full bg-badge px-1.5 text-xs font-normal text-tertiary-foreground tabular-nums">{t.count}</span>}
        </button>
      ))}
    </div>
  )
}

/** Sekcja panelu szczegółów: zwijana; zwinięta pokazuje jedną linię podsumowania. Pola: etykieta 118 px / wartość */
export function DetailSection({ title, count, rows, summary, defaultOpen = true, children }: {
  title: string; count?: React.ReactNode; rows?: [string, React.ReactNode][]; summary?: React.ReactNode; defaultOpen?: boolean; children?: React.ReactNode
}) {
  const [open, setOpen] = React.useState(defaultOpen)
  const id = React.useId()
  return (
    <section className="border-b border-border py-3.5 pr-4 pl-5">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(o => !o)}
          className="flex w-full items-center gap-1.5 text-left text-[13px] font-semibold text-foreground outline-none focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          {title}{count !== undefined && <span className="font-normal text-muted-foreground">{count}</span>}<span className="grow" />
          <ChevronDown className={cn('size-3.5 text-subtle-foreground transition-transform motion-reduce:transition-none', !open && '-rotate-90')} />
        </button>
      </h3>
      {!open && summary && <p className="mt-0.5 text-xs text-muted-foreground">{summary}</p>}
      {open && (
        <div id={id} className="mt-2 flex flex-col gap-1.5">
          {rows && (
            <dl className="flex flex-col gap-0.5">
              {rows.map(([l, v]) => <div key={l} className="grid grid-cols-[118px_minmax(0,1fr)] gap-3 py-[5px] text-[13px]"><dt className="text-muted-foreground">{l}</dt><dd className="min-w-0 text-foreground [overflow-wrap:anywhere]">{v}</dd></div>)}
            </dl>
          )}
          {children}
        </div>
      )}
    </section>
  )
}

/** Komunikat w treści (np. brak kontaktu do wysyłek): tło warning-muted, promień 10, akcja po prawej */
export function InlineAlert({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div role="status" className="flex items-center gap-2.5 rounded-[10px] bg-warning-muted py-2 pr-2 pl-3.5 text-[13px] leading-[18px] text-warning-muted-foreground max-sm:flex-wrap">
      <AlertCircle className="size-4 shrink-0" /><span className="flex-1">{children}</span>{action}
    </div>
  )
}

/** Przypis pod listą w karcie (np. „Zmianę wprowadź w Sidomie”) */
export function CardNote({ children }: { children: React.ReactNode }) {
  return <p className="flex items-start gap-2 border-t border-border bg-outline-hover px-4 py-2.5 text-xs text-tertiary-foreground"><Info className="mt-px size-3.5 shrink-0 text-muted-foreground" />{children}</p>
}

/** Lista pól rekordu w karcie: wiersze 44 px, etykieta 240 px; puste pola z ERP jako „Brak w rekordzie” */
export function FieldList({ rows }: { rows: [string, React.ReactNode | null][] }) {
  return (
    <dl>
      {rows.map(([l, v]) => (
        <div key={l} className="grid min-h-11 grid-cols-[minmax(170px,240px)_minmax(0,1fr)] items-center border-b border-border px-4 text-[13px] last:border-b-0 max-sm:grid-cols-1 max-sm:gap-0.5 max-sm:py-2.5">
          <dt className="text-muted-foreground">{l}</dt><dd className="text-foreground"><Val v={v} /></dd>
        </div>
      ))}
    </dl>
  )
}
