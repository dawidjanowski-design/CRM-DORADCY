import { useRef, useState, type ReactNode } from 'react'
import { go, useApp } from '../store'
import { Icon, InsetCard, Status, type Tone } from './ui'
import type { KV, Val } from '../data/rekordy'

/* Wspólne części kart rekordu (klient, emitent, emisja). Projekt: Figma ERP-UI, sekcja „Klient, emitent, emisja”.
   Układ: główna kolumna (nagłówek rekordu, metryki, zakładki, treść) + panel szczegółów 320 px po prawej. */

export const EMPTY = 'Brak w rekordzie'
export const V = ({ v }: { v: Val }) => v == null ? <span className="rc-empty">{EMPTY}</span> : <>{v}</>

export function RecordLayout({ children, side }: { children: ReactNode; side: ReactNode }) {
  return (
    <div className="rc">
      <div className="rc-main">{children}</div>
      <aside className="rc-side" aria-label="Szczegóły">{side}</aside>
    </div>
  )
}

/** Nagłówek rekordu: awatar albo kafel, nazwa ze stanami, linia kontaktu/metadanych, opcjonalny podpis */
export function RecHead({ lead, crumb, title, tags, meta, sub }: {
  lead: ReactNode; crumb?: ReactNode; title: string; tags?: ReactNode; meta?: { icon: string; text: ReactNode }[]; sub?: ReactNode
}) {
  return (
    <header className="rc-head">
      {lead}
      <div className="rc-who">
        {crumb && <div className="rc-crumb">{crumb}</div>}
        <div className="rc-name"><h2>{title}</h2>{tags}</div>
        {meta && <div className="rc-meta">{meta.map((m, i) => <span key={i}><Icon name={m.icon} size={14} />{m.text}</span>)}</div>}
        {sub && <p className="rc-sub">{sub}</p>}
      </div>
    </header>
  )
}

export const Tile = ({ icon, tone }: { icon: string; tone?: 'violet' }) => <span className={`rc-tile ${tone ?? ''}`} aria-hidden="true"><Icon name={icon} size={24} /></span>

export function Tag({ tone = 'plain', dot = true, children }: { tone?: Tone; dot?: boolean; children: ReactNode }) {
  return <span className={dot ? '' : 'rc-nodot'}><Status tone={tone}>{children}</Status></span>
}

/** Rząd metryk w karcie: etykieta 12, wartość 20/28, podpis 12 */
export function Metrics({ items, wide }: { items: { label: string; value: ReactNode; sub?: ReactNode; muted?: boolean }[]; wide?: number }) {
  return (
    <div className="rc-metrics" style={wide ? { gridTemplateColumns: `${wide}px repeat(${items.length - 1}, minmax(0,1fr))` } : { gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>
      {items.map(m => (
        <div key={m.label} className="rc-metric">
          <span className="rc-ml">{m.label}</span>
          <span className={`rc-mv num ${m.muted ? 'muted' : ''}`}>{m.value}</span>
          {m.sub && <span className="rc-ms">{m.sub}</span>}
        </div>
      ))}
    </div>
  )
}

/** Zakładki z podkreśleniem; stan w adresie (?tab=), strzałki przenoszą fokus */
export function Tabs({ base, tabs, active }: { base: string; tabs: { id: string; label: string; count?: number | string }[]; active: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const i = tabs.findIndex(t => t.id === active)
    const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]
    go(`${base}?tab=${n.id}`)
    requestAnimationFrame(() => ref.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus())
  }
  return (
    <div className="rc-tabs" role="tablist" ref={ref} onKeyDown={onKey}>
      {tabs.map(t => (
        <button key={t.id} type="button" role="tab" aria-selected={t.id === active} tabIndex={t.id === active ? 0 : -1} onClick={() => go(`${base}?tab=${t.id}`)}>
          {t.label}{t.count !== undefined && <span className="count">{t.count}</span>}
        </button>
      ))}
    </div>
  )
}

/** Sekcja panelu bocznego: zwijana; zwinięta pokazuje jedną linię podsumowania */
export function SideSec({ title, count, rows, summary, open: init = true, children }: {
  title: string; count?: number | string; rows?: [string, ReactNode][]; summary?: ReactNode; open?: boolean; children?: ReactNode
}) {
  const [open, setOpen] = useState(init)
  const id = 'ss-' + title.replace(/\W+/g, '-')
  return (
    <section className={`rc-sec ${open ? 'open' : ''}`}>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(o => !o)}>
          <span>{title}</span>{count !== undefined && <span className="muted">{count}</span>}<span className="grow" />
          <Icon name="chevron-down" size={14} className="rc-chev" />
        </button>
      </h3>
      {!open && summary && <p className="rc-sum">{summary}</p>}
      {open && (
        <div id={id} className="rc-sec-b">
          {rows && <dl className="rc-kv">{rows.map(([l, v]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>}
          {children}
        </div>
      )}
    </section>
  )
}

/** Lista pól w karcie (etykieta / wartość); puste pola z ERP jako „Brak w rekordzie” */
export function Fields({ rows, note }: { rows: KV[]; note?: ReactNode }) {
  return (
    <>
      <dl className="kvi rc-fields">{rows.map(([l, v]) => <div key={l}><dt>{l}</dt><dd><V v={v} /></dd></div>)}</dl>
      {note && <p className="rc-note"><Icon name="info" size={14} />{note}</p>}
    </>
  )
}

export function FieldCards({ groups, note }: { groups: { title: string; icon: string; rows: KV[] }[]; note?: ReactNode }) {
  return <>{groups.map((g, i) => <InsetCard key={g.title} icon={g.icon} title={g.title}><Fields rows={g.rows} note={i === groups.length - 1 ? note : undefined} /></InsetCard>)}</>
}

/** Prosta tabela na siatce .tbl; kolumny „r” wyrównane do prawej */
export function Grid({ cols, head, rows, label }: { cols: string; head: (string | { t: string; r?: boolean; icon?: string })[]; rows: ReactNode[][]; label: string }) {
  const h = head.map(x => typeof x === 'string' ? { t: x } : x)
  return (
    <div className="rc-scroll">
      <div className="tbl rc-tbl" role="table" aria-label={label} style={{ ['--cols' as string]: cols }}>
        <div className="tr th" role="row">{h.map((c, i) => <div key={i} role="columnheader" className={c.r ? 'r-al' : ''}>{c.icon && <Icon name={c.icon} size={14} />}{c.t}</div>)}</div>
        {rows.map((r, j) => <div key={j} className="tr" role="row">{r.map((c, i) => <div key={i} role="cell" className={h[i]?.r ? 'r-al num' : ''}>{c}</div>)}</div>)}
      </div>
    </div>
  )
}

export function useSoon() {
  const { notify } = useApp()
  return (what: string) => notify(`Prototyp: ${what} – akcja do zaprojektowania`)
}
