import { useMemo, useState } from 'react'
import { go, useApp } from '../store'
import { DAY_LABEL, DAY_LONG, EVENTS, TOTAL, TYPE_TONE, plainText, type Actor, type Ev, type EvType, type Part } from '../data/historia'
import { Avatar, Drawer, Empty, Icon, InsetCard, PageHead, Status } from '../components/ui'
import { FilterPill } from '../components/Table'

/* Historia zdarzeń (audyt): jedna lista zdarzeń ze wszystkich modułów, filtry, szuflada ze szczegółami.
   Projekt: Figma ERP-UI, sekcja „Historia zdarzeń”. Trasy: #/historia, #/historia?zdarzenie=<id> */

const nf = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
const TYPES = Object.keys(TYPE_TONE) as EvType[]
const uniq = <T,>(a: T[]) => [...new Set(a)]
const PERIODS = [{ value: 'dzis', label: 'Dzisiaj' }, { value: '7', label: 'Ostatnie 7 dni' }, { value: '30', label: 'Ostatnie 30 dni' }]

function Sentence({ parts }: { parts: Part[] }) {
  return <>{parts.map((p, i) => (typeof p === 'string' ? <span key={i}>{p}</span> : <b key={i}>{p[0]}</b>))}</>
}

function Who({ actor, size = 24 }: { actor: Actor; size?: 24 | 32 }) {
  return actor.kind === 'person'
    ? <Avatar initials={actor.initials} color={actor.color} size={size} />
    : <span className={`hz-sys s${size}`} aria-hidden="true"><Icon name={actor.icon} size={size === 32 ? 16 : 14} /></span>
}

export function Historia() {
  const { route, notify } = useApp()
  const p = route.params
  const open = EVENTS.find(e => e.id === p.get('zdarzenie'))
  const setOpen = (id: string | null) => {
    const n = new URLSearchParams(p); id ? n.set('zdarzenie', id) : n.delete('zdarzenie')
    const s = n.toString(); go(`historia${s ? '?' + s : ''}`)
  }

  const [q, setQ] = useState('')
  const [period, setPeriod] = useState(['7'])
  const [mods, setMods] = useState<string[]>([])
  const [people, setPeople] = useState<string[]>([])
  const [types, setTypes] = useState<string[]>([])
  const f = q.trim().toLowerCase()
  const rows = useMemo(() => EVENTS.filter(e =>
    (period[0] !== 'dzis' || e.day === '2026-12-09') &&
    (!mods.length || mods.includes(e.module)) &&
    (!people.length || people.includes(e.actor.name)) &&
    (!types.length || types.includes(e.type)) &&
    (!f || [e.id, e.actor.name, e.module, plainText(e.text), ...e.details.map(d => d[1])].some(s => s.toLowerCase().includes(f)))
  ), [period, mods, people, types, f])
  const filtered = !!(f || mods.length || people.length || types.length || period[0] === 'dzis')
  const clear = () => { setQ(''); setMods([]); setPeople([]); setTypes([]); setPeriod(['7']) }
  const days = uniq(rows.map(r => r.day))
  const count = (pick: (e: Ev) => string, v: string) => EVENTS.filter(e => pick(e) === v).length
  const cols = '96px 220px minmax(300px,1fr) 160px 132px 44px'

  return (
    <>
      <PageHead icon="clock" title="Historia zdarzeń" meta="Wszystkie moduły · zapis przechowywany 5 lat">
        <button className="btn btn-secondary" onClick={() => notify(`Eksport ${filtered ? rows.length : nf(TOTAL)} zdarzeń zostanie pobrany jako CSV`)}><Icon name="download" size={14} />Eksportuj (CSV)</button>
      </PageHead>
      <div className="page">
        <div className="ihr-bar hz-bar">
          <label className="ihr-search hz-search"><Icon name="search" size={14} /><input className="input" value={q} onChange={e => setQ(e.target.value)}
            placeholder="Szukaj po osobie, obiekcie lub ID…" aria-label="Szukaj zdarzeń" /></label>
          <FilterPill label="Okres" opts={PERIODS} selected={period} onChange={setPeriod} />
          <FilterPill label="Moduł" multi allLabel="Wszystkie" selected={mods} onChange={setMods}
            opts={uniq(EVENTS.map(e => e.module)).map(m => ({ value: m, label: m, n: count(e => e.module, m) }))} />
          <FilterPill label="Osoba" multi allLabel="Wszystkie" selected={people} onChange={setPeople}
            opts={uniq(EVENTS.map(e => e.actor.name)).map(n => {
              const a = EVENTS.find(e => e.actor.name === n)!.actor
              return { value: n, label: n, n: count(e => e.actor.name, n), lead: <Who actor={a} /> }
            })} />
          <FilterPill label="Typ akcji" multi allLabel="Wszystkie" selected={types} onChange={setTypes}
            opts={TYPES.map(t => ({ value: t, label: t, n: count(e => e.type, t) }))} />
          {filtered && <button className="btn btn-ghost btn-sm" onClick={clear}>Wyczyść filtry</button>}
        </div>

        <InsetCard icon="clock" title="Zdarzenia" count={filtered ? rows.length : nf(TOTAL)}>
          {rows.length > 0 && (
            <div className="ihr-scroll">
              <div className="tbl ihr-tbl hz-tbl" role="table" aria-label="Historia zdarzeń" style={{ ['--cols' as string]: cols }}>
                <div className="tr th" role="row">
                  {[['clock', 'Godzina'], ['user', 'Kto'], ['file-text', 'Zdarzenie'], ['layers', 'Moduł'], ['edit-3', 'Typ akcji']]
                    .map(([i, l]) => <div key={l} role="columnheader"><Icon name={i} size={14} />{l}</div>)}
                  <div role="columnheader" aria-label="Otwórz" />
                </div>
                {days.map(d => (
                  <div key={d} role="rowgroup" className="hz-group">
                    <div className="hz-day" role="row"><span role="cell">{DAY_LABEL[d]}</span></div>
                    {rows.filter(r => r.day === d).map(e => (
                      <button key={e.id} type="button" className={`tr ihr-row ${open?.id === e.id ? 'sel' : ''}`} role="row" onClick={() => setOpen(e.id)}
                        aria-label={`${e.time.slice(0, 5)}, ${e.actor.name}: ${plainText(e.text)}`}>
                        <div role="cell" className="num hz-c-time">{e.time.slice(0, 5)}</div>
                        <div role="cell" className="hz-c-who"><Who actor={e.actor} />{e.actor.kind === 'person' ? <b className="trunc">{e.actor.name}</b> : <span className="trunc ihr-t3">{e.actor.name}</span>}</div>
                        <div role="cell" className="hz-text hz-c-text"><span className="trunc"><Sentence parts={e.text} /></span></div>
                        <div role="cell" className="ihr-t3 hz-c-mod"><span className="trunc">{e.module}</span></div>
                        <div role="cell" className="hz-c-type"><Status tone={TYPE_TONE[e.type]}>{e.type}</Status></div>
                        <div role="cell" className="hz-c-chev"><Icon name="chevron-right" size={14} className="ihr-chev" /></div>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
          {rows.length === 0
            ? <Empty icon="search" title="Brak zdarzeń dla tych filtrów" hint="Zmień okres albo usuń część filtrów." action={<button className="btn btn-secondary" onClick={clear}>Wyczyść filtry</button>} />
            : (
              <div className="hz-foot">
                <span className="muted">{filtered ? `${rows.length} z ${nf(TOTAL)} zdarzeń` : `1–${rows.length} z ${nf(TOTAL)} zdarzeń`}</span>
                <span className="grow" />
                <button className="btn btn-secondary btn-sm" disabled>Poprzednie</button>
                <button className="btn btn-secondary btn-sm" disabled={filtered} onClick={() => notify('Prototyp: pokazujemy tylko pierwszą stronę')}>Następne</button>
              </div>
            )}
        </InsetCard>
      </div>

      <Drawer open={!!open} onClose={() => setOpen(null)} title={open ? `Zdarzenie ${open.id}` : 'Zdarzenie'} icon="clock"
        footer={<>
          <button className="btn btn-secondary" onClick={() => { navigator.clipboard?.writeText(`${location.origin}${location.pathname}#/historia?zdarzenie=${open?.id}`).catch(() => {}); notify('Skopiowano link do zdarzenia') }}><Icon name="copy" size={14} />Kopiuj link do zdarzenia</button>
          <span className="grow" />
          {open && <button className="btn btn-ghost" onClick={() => { setPeople([open.actor.name]); setOpen(null) }}><Icon name="arrow-right" size={14} />Wszystkie zdarzenia tej osoby</button>}
        </>}>
        {open && <EventDetail ev={open} />}
      </Drawer>
    </>
  )
}

function EventDetail({ ev }: { ev: Ev }) {
  const a = ev.actor
  return (
    <div className="ihr-dw">
      <div className="ihr-who"><Who actor={a} size={32} /><div><b>{a.name}</b><span className="muted">{a.kind === 'person' ? `${a.role} · ${a.email}` : a.role}</span></div></div>
      <div className="ihr-op"><Status tone={TYPE_TONE[ev.type]}>{ev.type}</Status><span className="muted">{DAY_LONG[ev.day]}, {ev.time} · {ev.module}</span></div>
      <p className="hz-sentence"><Sentence parts={ev.text} /></p>
      {ev.changes && (
        <InsetCard icon="repeat" title="Co się zmieniło">
          <div className="ihr-changes">
            {ev.changes.map(([k, was, now]) => (
              <div key={k}><span className="muted">{k}</span><span><s className="dim">{was}</s><Icon name="arrow-right" size={12} className="ihr-chev" /><b className="ihr-now">{now}</b></span></div>
            ))}
          </div>
        </InsetCard>
      )}
      <InsetCard icon="hash" title="Szczegóły zdarzenia">
        <dl className="kvi ihr-kvi">
          <div><dt>ID zdarzenia</dt><dd className="mono">{ev.id}</dd></div>
          {ev.details.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </InsetCard>
    </div>
  )
}
