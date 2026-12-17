import { useMemo, useRef, useState } from 'react'
import { go, useApp } from '../store'
import { OP_TONE, REJECTED, ROWS, RUNS, fileOf, type Run } from '../data/importHr'
import { Avatar, Drawer, Empty, Icon, InsetCard, PageHead, Segmented, Status, useDismiss } from '../components/ui'
import { FilterPill } from '../components/Table'

/* Import z HR (Optima): historia importów, szczegóły importu (zaimportowane / niezaimportowane), szuflada wiersza
   i import nieudany. Projekt: Figma ERP-UI, sekcja „Import z HR”.
   Import nie usuwa pracowników i nie zawiera e-maila. IT widzi dane z importu w całości (zakłada konta i nadaje dostępy).
   Trasy: #/import-hr[?strona=N], #/import-hr/<id>[?tab=bledy][&wiersz=<ID Optima>] */

const nf = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
const PAGE = 11
const plural = (n: number) => (n === 1 ? 'wiersz' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'wiersze' : 'wierszy')

export function ImportHr() {
  const { route } = useApp()
  const id = route.path.split('/')[1]
  if (!id) return <History />
  const run = RUNS.find(r => r.id === id)
  if (!run) return (
    <>
      <PageHead icon="download" title="Import z HR" />
      <div className="page"><Empty icon="compass" title="Nie ma takiego importu" hint="Mógł zostać usunięty z historii."
        action={<a className="btn btn-secondary" href="#/import-hr">Historia importów</a>} /></div>
    </>
  )
  return run.status === 'error' ? <Failed run={run} /> : <Details run={run} />
}

/* ---------- podsumowanie: status, data, plik i kafelki z liczbami ---------- */
function Summary({ run, title, right }: { run: Run; title: string; right?: React.ReactNode }) {
  const failed = run.status === 'error'
  const files = run.fileList ?? []
  const many = files.length > 1   // import z kilku plików: suma wierszy i lista plików pod liczbami
  const tiles: [string, string, string?][] = [
    [many ? 'Wierszy w plikach' : 'Wierszy w pliku', failed ? '–' : nf(many ? files.reduce((s, f) => s + f.count, 0) : run.inFile)], ['Dodani', failed ? '–' : String(run.added)], ['Zmienieni', failed ? '–' : String(run.changed)],
    ['Odrzuceni', failed ? '–' : String(run.rejected), !failed && run.rejected ? 'bad' : undefined],
  ]
  return (
    <InsetCard icon={title === 'Ostatni import' ? 'clock' : 'bar-chart-2'} title={title} right={right}>
      <div className="ihr-head">
        <Status tone={failed ? 'danger' : 'ok'}>{failed ? 'Błąd' : 'Udany'}</Status>
        <b>{run.long}, {run.time}</b>
        <span className="muted">{failed ? `Przerwany po ${run.total ?? run.duration} · oczekiwany plik ${run.file}` : many ? `Trwał ${run.duration} · ${files.length} ${files.length < 5 ? 'pliki' : 'plików'}` : `Trwał ${run.duration} · plik ${run.file}`}</span>
      </div>
      <div className="ihr-tiles">
        {tiles.map(([l, v, t]) => <div key={l}><span>{l}</span><b className={`num ${failed ? 'dim' : t ?? ''}`}>{v}</b></div>)}
      </div>
      {many && (
        <div className="ihr-sum-files">
          <div className="ihr-files-h">Pliki wczytane w tym imporcie</div>
          {files.map(f => (
            <div key={f.name} className="ihr-file"><Icon name="file-text" size={14} /><b>{f.name}</b><span className="rc-nodot"><Status tone={f.tone}>{f.why}</Status></span><span className="grow" /><span className="muted">{f.rows}</span></div>
          ))}
        </div>
      )}
    </InsetCard>
  )
}

/* ---------- nagłówek podstrony: strzałka wstecz, okruszki „Import z HR / data”, meta, akcje ---------- */
function DetailHead({ run, meta, children }: { run: Run; meta: string; children?: React.ReactNode }) {
  return (
    <header className="ph">
      <a className="ibtn sm ihr-back" href="#/import-hr" aria-label="Wróć do historii importów"><Icon name="arrow-left" size={16} /></a>
      <nav className="ihr-crumbs" aria-label="Ścieżka"><a href="#/import-hr">Import z HR</a><span aria-hidden="true">/</span></nav>
      <h1>{run.long.split(', ')[1]}</h1>
      <span className="vsep" /><span className="ph-meta">{meta}</span>
      <span className="grow" />
      {children && <div className="ph-act">{children}</div>}
    </header>
  )
}

/* ---------- wybór okresu: gotowe zakresy albo własne daty od–do ---------- */
type Period = { p: '7' | '30' | 'all' | 'custom'; from: string; to: string }
const TODAY = '2026-12-08'   // „dziś” w danych przykładowych
const back = (d: string, days: number) => new Date(Date.parse(d) - days * 864e5).toISOString().slice(0, 10)
const dmy = (d: string) => d ? d.split('-').reverse().join('.') : '…'
const inPeriod = (id: string, per: Period) => {
  const d = id.slice(0, 10)
  if (per.p === 'all') return true
  if (per.p === 'custom') return (!per.from || d >= per.from) && (!per.to || d <= per.to)
  return d > back(TODAY, Number(per.p))
}
const PRESETS: [Period['p'], string][] = [['7', 'Ostatnie 7 dni'], ['30', 'Ostatnie 30 dni'], ['all', 'Cały okres']]

function PeriodPill({ value, onChange }: { value: Period; onChange: (p: Period) => void }) {
  const [open, setOpen] = useState(false)
  const [from, setFrom] = useState(value.from), [to, setTo] = useState(value.to)
  const btn = useRef<HTMLButtonElement>(null), pop = useRef<HTMLDivElement>(null)
  useDismiss(open, () => setOpen(false), [btn, pop], btn)
  const label = value.p === 'custom' ? `${dmy(value.from)} – ${dmy(value.to)}` : PRESETS.find(x => x[0] === value.p)![1]
  const pick = (p: Period['p']) => { onChange({ p, from: '', to: '' }); setOpen(false); btn.current?.focus() }
  const ok = !!(from || to) && (!from || !to || from <= to)
  return (
    <div className="fwrap">
      <button ref={btn} className={`pill ${value.p !== '30' ? 'on' : ''}`} aria-haspopup="dialog" aria-expanded={open}
        onClick={() => { setOpen(o => !o); setFrom(value.from); setTo(value.to) }}>
        <span className="pl"><Icon name="calendar" size={14} />Okres</span>
        <span className="pv">{label}<Icon name="chevron-down" size={14} /></span>
      </button>
      <div ref={pop} className={`fmenu right ihr-period ${open ? 'open' : ''}`} role="dialog" aria-label="Okres">
        <div className="fm-h">Okres</div>
        <div className="fm-list" role="radiogroup" aria-label="Gotowe zakresy">
          {PRESETS.map(([p, l]) => (
            <button key={p} className="fo" role="radio" aria-checked={value.p === p} onClick={() => pick(p)}><span className="rd" /><span className="trunc">{l}</span></button>
          ))}
        </div>
        <div className="ihr-range">
          <span className="ihr-range-l">Własny zakres</span>
          <label>Od<input type="date" className="input" value={from} max={to || TODAY} onChange={e => setFrom(e.target.value)} /></label>
          <label>Do<input type="date" className="input" value={to} min={from || undefined} max={TODAY} onChange={e => setTo(e.target.value)} /></label>
          <button className="btn btn-primary btn-sm" disabled={!ok} onClick={() => { onChange({ p: 'custom', from, to }); setOpen(false); btn.current?.focus() }}>Zastosuj</button>
        </div>
      </div>
    </div>
  )
}

/* ---------- 1. historia importów ---------- */
function History() {
  const { notify, route } = useApp()
  const [onlyIssues, setOnlyIssues] = useState(false)
  const [period, setPeriod] = useState<Period>({ p: '30', from: '', to: '' })
  const [open, setOpen] = useState<string | null>('2026-12-07')
  const all = RUNS.filter(r => inPeriod(r.id, period) && (!onlyIssues || r.status === 'error' || r.rejected > 0))
  const pages = Math.max(1, Math.ceil(all.length / PAGE))
  const page = Math.min(pages, Math.max(1, Number(route.params.get('strona')) || 1))
  const runs = all.slice((page - 1) * PAGE, page * PAGE)
  const setPage = (n: number) => go(n > 1 ? `import-hr?strona=${n}` : 'import-hr')
  const last = RUNS.find(r => r.trigger === 'auto') ?? RUNS[0]
  const cols = '32px minmax(160px,1.3fr) minmax(158px,1.3fr) minmax(128px,1fr) minmax(56px,.6fr) minmax(68px,.7fr) minmax(84px,.8fr) minmax(88px,.8fr) minmax(84px,.8fr) minmax(130px,1.6fr) 40px'
  const n = (v: number, run: Run, bad = false) => <span className={`num ${run.status === 'error' || v === 0 ? 'dim' : bad ? 'ihr-bad' : ''}`}>{run.status === 'error' ? '–' : v}</span>
  return (
    <>
      <PageHead icon="download" title="Import z HR" meta="Optima · codziennie o 02:00">
        <button className="btn btn-secondary" onClick={() => notify('Raport importów zostanie pobrany jako CSV')}><Icon name="download" size={14} />Pobierz raport CSV</button>
        <button className="btn btn-primary" onClick={() => notify('Import uruchomiony ręcznie. Wynik pojawi się w historii za około 2 minuty')}><Icon name="zap" size={14} />Uruchom import teraz</button>
      </PageHead>
      <div className="page">
        <Summary run={last} title="Ostatni import" right={<a className="btn btn-ghost btn-sm" href={`#/import-hr/${last.id}`}>Zobacz szczegóły<Icon name="arrow-right" size={14} /></a>} />
        <InsetCard icon="layers" title="Historia importów" count={all.length}
          right={<><PeriodPill value={period} onChange={p => { setPeriod(p); setPage(1) }} /><button className={`tog ${onlyIssues ? 'on' : ''}`} aria-pressed={onlyIssues} onClick={() => { setOnlyIssues(v => !v); setPage(1) }}><Icon name="sliders" size={14} />Tylko z problemami</button></>}>
          <div className="ihr-scroll">
            <div className="tbl ihr-tbl ihr-hist" role="table" aria-label="Historia importów" style={{ ['--cols' as string]: cols }}>
              <div className="tr th" role="row">
                <div role="columnheader" aria-label="Pliki w imporcie" />
                {[['calendar', 'Data wykonania'], ['zap', 'Uruchomienie'], ['check-circle', 'Status'], ['file-text', 'Pliki'], ['plus', 'Dodani'], ['edit-3', 'Zmienieni'], ['x-circle', 'Odrzuceni'], ['clock', 'Czas'], ['info', 'Uwagi']]
                  // kolumny z liczbami bez ikon: więcej oddechu między kolumnami
                  .map(([i, l]) => { const num = ['Pliki', 'Dodani', 'Zmienieni', 'Odrzuceni'].includes(l); return <div key={l} role="columnheader" className={num ? 'ihr-r' : ''}>{!num && <Icon name={i} size={14} />}{l}</div> })}
                <div role="columnheader" aria-label="Otwórz" />
              </div>
              {runs.map(r => {
                const has = !!r.fileList?.length
                const isOpen = has && open === r.id
                return (
                  <div key={r.id} role="rowgroup" className={isOpen ? 'ihr-open' : ''}>
                    <a className="tr ihr-row" role="row" href={`#/import-hr/${r.link ?? r.id}`} aria-label={`Import z ${r.date}, ${r.time}`}>
                      <div role="cell" className="ihr-tog">{has && (
                        <button type="button" className="ibtn sm" aria-expanded={isOpen} aria-label={isOpen ? 'Zwiń listę plików' : 'Pokaż pliki w imporcie'}
                          onClick={e => { e.preventDefault(); e.stopPropagation(); setOpen(isOpen ? null : r.id) }}><Icon name="chevron-down" size={16} className="ihr-chev ihr-rot" /></button>)}</div>
                      <div role="cell"><b>{r.date}, {r.time}</b></div>
                      <div role="cell" className="ihr-t3">{r.trigger === 'manual' ? <><Icon name="user" size={14} />Ręcznie, {r.by}</> : <><Icon name="clock" size={14} />Automatycznie</>}</div>
                      <div role="cell"><Status tone={r.status === 'error' ? 'danger' : 'ok'}>{r.status === 'error' ? 'Błąd' : 'Udany'}</Status></div>
                      <div role="cell" className="ihr-r num">{r.files}</div>
                      <div role="cell" className="ihr-r">{n(r.added, r)}</div><div role="cell" className="ihr-r">{n(r.changed, r)}</div><div role="cell" className="ihr-r">{n(r.rejected, r, true)}</div>
                      <div role="cell" className="num ihr-t3">{r.duration}</div>
                      <div role="cell" className={r.status === 'error' ? 'ihr-err' : r.rejected ? 'ihr-warn' : 'ihr-t3 ihr-small'}><span className="trunc">{r.note}</span></div>
                      <div role="cell"><Icon name="chevron-right" size={14} className="ihr-chev" /></div>
                    </a>
                    {isOpen && (
                      <div className="ihr-files" role="row">
                        <div role="cell" className="ihr-files-card">
                          <div className="ihr-files-h">Pliki wczytane w tym imporcie</div>
                          {r.fileList!.map(f => (
                            <div key={f.name} className="ihr-file"><Icon name="file-text" size={14} /><b>{f.name}</b><span className="rc-nodot"><Status tone={f.tone}>{f.why}</Status></span><span className="grow" /><span className="muted">{f.rows}</span></div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
          {runs.length === 0 && (onlyIssues
            ? <Empty icon="check-circle" title="Bez problemów" hint="W wybranym okresie wszystkie importy przeszły bez odrzuconych wierszy." />
            : <Empty icon="calendar" title="Brak importów w tym okresie" hint="Wybierz inny zakres dat." />)}
          {runs.length > 0 && (
            <div className="hz-foot">
              <span className="muted">{(page - 1) * PAGE + 1}–{(page - 1) * PAGE + runs.length} z {all.length} importów</span>
              <span className="grow" />
              <nav className="ihr-pager" aria-label="Strony historii">
                <button className="ibtn sm" disabled={page === 1} onClick={() => setPage(page - 1)} aria-label="Poprzednia strona"><Icon name="chevron-left" size={14} /></button>
                {Array.from({ length: pages }, (_, i) => i + 1).map(i => (
                  <button key={i} className={`ihr-pg ${i === page ? 'on' : ''}`} aria-current={i === page ? 'page' : undefined} onClick={() => setPage(i)}>{i}</button>
                ))}
                <button className="ibtn sm" disabled={page === pages} onClick={() => setPage(page + 1)} aria-label="Następna strona"><Icon name="chevron-right" size={14} /></button>
              </nav>
            </div>
          )}
        </InsetCard>
      </div>
    </>
  )
}

/* ---------- 2–5. szczegóły importu ---------- */
function Details({ run }: { run: Run }) {
  const { route, notify } = useApp()
  const p = route.params
  const tab = p.get('tab') === 'bledy' ? 'bledy' : 'ok'
  const open = ROWS.find(r => r.id === p.get('wiersz'))
  const [q, setQ] = useState('')
  const [ops, setOps] = useState<string[]>(['Dodany', 'Zmieniony'])
  // zmiana zakładki, widoku lub wiersza: przez adres, żeby dało się podlinkować i wrócić strzałką
  const nav = (patch: Record<string, string | null>) => {
    const n = new URLSearchParams(p)
    for (const [k, v] of Object.entries(patch)) v === null ? n.delete(k) : n.set(k, v)
    const s = n.toString(); go(`import-hr/${run.id}${s ? '?' + s : ''}`)
  }

  const f = q.trim().toLowerCase()
  const rows = useMemo(() => ROWS.filter(r => (!ops.length || ops.includes(r.op)) && (!f || r.id.includes(f) || r.name.toLowerCase().includes(f))), [ops, f])
  const rej = REJECTED.filter(r => !f || r.id.includes(f))
  const changed = run.added + run.changed
  const unchanged = run.inFile - run.rejected - changed

  // import z kilku plików: kolumna „Plik”, a „Wiersz w pliku” dotyczy tego pliku
  const many = (run.fileList?.length ?? 0) > 1
  const okCols = many ? '100px minmax(170px,1fr) minmax(150px,1fr) 120px 124px minmax(200px,1.1fr) 116px' : '120px minmax(220px,1.3fr) minmax(170px,1fr) 160px 140px 130px'
  const errCols = many ? '110px minmax(180px,1fr) 120px 180px minmax(240px,1.3fr) 140px 140px' : '120px 130px 200px minmax(260px,1fr) 150px 150px'

  return (
    <>
      <DetailHead run={run} meta={`${run.long.split(', ')[0]}, ${run.time} · trwał ${run.duration}`}>
        <button className="btn btn-secondary" onClick={() => notify('Wiersze importu zostaną pobrane jako CSV')}><Icon name="download" size={14} />Pobierz wiersze (CSV)</button>
      </DetailHead>
      <div className="page">
        <Summary run={run} title="Podsumowanie" />

        <div className="ihr-bar">
          <Segmented label="Wiersze importu" value={tab} onChange={v => nav({ tab: v === 'bledy' ? 'bledy' : null, wiersz: null })}
            options={[
              { value: 'ok', icon: 'check-circle', label: <>Zaimportowane <span className="count">{nf(run.inFile - run.rejected)}</span></> },
              { value: 'bledy', icon: 'x-circle', label: <>Niezaimportowane <span className="count">{run.rejected}</span></> },
            ]} />
          <span className="grow" />
          <label className="ihr-search"><Icon name="search" size={14} /><input className="input" value={q} onChange={e => setQ(e.target.value)}
            placeholder={tab === 'ok' ? 'Szukaj po ID Optima lub nazwisku' : 'Szukaj po ID Optima'} aria-label="Szukaj wierszy" /></label>
          {tab === 'ok' && <FilterPill label="Operacja" multi selected={ops} onChange={setOps} allLabel="Wszystkie"
            opts={(['Dodany', 'Zmieniony', 'Bez zmian'] as const).map(o => ({ value: o, label: o, n: ROWS.filter(r => r.op === o).length }))} />}
        </div>

        {tab === 'ok' ? (
          <InsetCard icon="user" title="Wiersze zaimportowane" right={<span className="muted ihr-small">Pokazano {rows.length} z {changed} ze zmianami · {nf(unchanged)} bez zmian</span>}>
            <div className="ihr-scroll">
              <div className={`tbl ihr-tbl ${many ? 'ihr-multi' : ''}`} role="table" aria-label="Wiersze zaimportowane" style={{ ['--cols' as string]: okCols }}>
                <div className="tr th" role="row">
                  <div role="columnheader"><Icon name="hash" size={14} />ID Optima</div>
                  {[['user', 'Pracownik'], ['award', 'Stanowisko'], ['layers', 'Dział'], ['calendar', 'Zatrudniony od']].map(([i, l]) => <div key={l} role="columnheader"><Icon name={i} size={14} />{l}</div>)}
                  {many && <div role="columnheader"><Icon name="file-text" size={14} />Plik</div>}
                  <div role="columnheader"><Icon name="repeat" size={14} />Operacja</div>
                </div>
                {rows.map(r => (
                  <button key={r.id} type="button" className={`tr ihr-row ${open?.id === r.id ? 'sel' : ''}`} role="row" onClick={() => nav({ wiersz: r.id })} aria-label={`Szczegóły wiersza ${r.id}`}>
                    <div role="cell" className="num ihr-t2">{r.id}</div>
                    <div role="cell"><Avatar initials={r.initials} color={r.color} size={24} /><b className="trunc">{r.name}</b></div>
                    <div role="cell"><span className="trunc">{r.title}</span></div>
                    <div role="cell" className="ihr-t2">{r.dept}</div>
                    <div role="cell" className="num ihr-t3">{r.since}</div>
                    {many && <div role="cell" className="mono ihr-t2"><span className="trunc">{fileOf(run, r.id)}</span></div>}
                    <div role="cell"><Status tone={OP_TONE[r.op]}>{r.op}</Status></div>
                  </button>
                ))}
              </div>
            </div>
            {rows.length === 0 && <Empty icon="search" title="Nic nie pasuje" hint="Zmień wyszukiwanie albo filtr operacji." />}
          </InsetCard>
        ) : (
          <>
            {run.rejected > 0 && (
              <div className="ihr-note warn" role="note">
                <Icon name="alert-circle" size={16} />
                <div><b>{run.rejected} {plural(run.rejected)} nie trafiły do MS DOS</b><span>Popraw dane w kartotece pracownika w Optimie. Poprawione wiersze zostaną pobrane w następnym imporcie (jutro, 02:00).</span></div>
                <button className="btn btn-secondary" onClick={() => notify('Plik błędów zostanie pobrany jako CSV')}><Icon name="download" size={14} />Pobierz plik błędów (CSV)</button>
              </div>
            )}
            <InsetCard icon="x-circle" title="Wiersze niezaimportowane" right={<span className="muted ihr-small">{run.rejected} z {nf(run.inFile)} wierszy w {many ? 'plikach' : 'pliku'}</span>}>
              {run.rejected === 0 ? <Empty icon="check-circle" title="Wszystkie wiersze zaimportowane" hint="W tym imporcie żaden wiersz nie został odrzucony." /> : (
                <div className="ihr-scroll">
                  <div className={`tbl ihr-tbl ${many ? 'ihr-multi' : ''}`} role="table" aria-label="Wiersze niezaimportowane" style={{ ['--cols' as string]: errCols }}>
                    <div className="tr th" role="row">
                      {[['hash', 'ID Optima'], ...(many ? [['file-text', 'Plik']] : []), ['file-text', 'Wiersz w pliku'], ['user', 'Imię i nazwisko z pliku'], ['alert-circle', 'Powód błędu'], ['folder', 'Pole w pliku'], ['edit-3', 'Wartość w pliku']]
                        .map(([i, l]) => <div key={l} role="columnheader"><Icon name={i} size={14} />{l}</div>)}
                    </div>
                    {rej.map(r => (
                      <div key={r.id} className="tr" role="row">
                        <div role="cell" className="num ihr-t2">{r.id}</div>
                        {many && <div role="cell" className="mono ihr-t2"><span className="trunc">{fileOf(run, r.id)}</span></div>}
                        <div role="cell" className="num ihr-t3">{nf(r.line)}</div>
                        <div role="cell"><b>{r.name}</b></div>
                        <div role="cell" className="ihr-reason"><b>{r.reason}</b><span>{r.hint}</span></div>
                        <div role="cell" className="mono ihr-t2">{r.field}</div>
                        <div role="cell" className={r.value ? 'mono ihr-t2' : 'dim'}>{r.value || '(puste)'}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </InsetCard>
          </>
        )}
      </div>

      <Drawer open={!!open} onClose={() => nav({ wiersz: null })} title={open ? `${open.name} · ${open.id}` : 'Wiersz importu'} icon="user"
        footer={<><button className="btn btn-secondary" onClick={() => go('uprawnienia/osoby')}><Icon name="user" size={14} />Otwórz kartę osoby w CBU</button><span className="grow" />
          <button className="btn btn-ghost" onClick={() => notify('Zgłoszenie błędu w danych trafi do Kadr')}><Icon name="alert-circle" size={14} />Zgłoś błąd w danych</button></>}>
        {open && <RowDetail row={open} run={run} />}
      </Drawer>
    </>
  )
}

/* ---------- szuflada: co się zmieniło + dane z Optimy ---------- */
function RowDetail({ row, run }: { row: (typeof ROWS)[number]; run: Run }) {
  const fields: [string, React.ReactNode][] = [
    ['ID Optima', <span className="num">{row.id}</span>], ['Imię i nazwisko', row.name], ['Telefon służbowy', <span className="num">{row.phone}</span>],
    ['Stanowisko', row.title], ['Dział', row.dept], ['Przełożony', row.boss], ['Data zatrudnienia', row.since], ['Forma zatrudnienia', row.contract],
    ['Status w Optimie', <Status tone="ok">Aktywny</Status>],
  ]
  return (
    <div className="ihr-dw">
      <div className="ihr-who"><Avatar initials={row.initials} color={row.color} size={32} /><div><b>{row.name}</b><span className="muted">ID Optima {row.id} · wiersz {nf(row.line)} w pliku{(run.fileList?.length ?? 0) > 1 ? ` ${fileOf(run, row.id)}` : ''}</span></div></div>
      <div className="ihr-op"><Status tone={OP_TONE[row.op]}>{row.op}</Status><span className="muted">w imporcie z {run.long.split(', ')[1]}, {run.time}</span></div>
      {row.changes && (
        <InsetCard icon="repeat" title="Co się zmieniło">
          <div className="ihr-changes">
            {row.changes.map(([k, was, now]) => (
              <div key={k}><span className="muted">{k}</span><span><s className="dim">{was}</s><Icon name="arrow-right" size={12} className="ihr-chev" /><b className="ihr-now">{now}</b></span></div>
            ))}
          </div>
        </InsetCard>
      )}
      <InsetCard icon="file-text" title="Dane z Optimy">
        <dl className="kvi ihr-kvi">{fields.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </InsetCard>
    </div>
  )
}

/* ---------- 6. import nieudany ---------- */
function Failed({ run }: { run: Run }) {
  const { notify } = useApp()
  const lastOk = RUNS.find(r => r.status === 'ok' && r.trigger === 'auto' && r.id < run.id)
  const tries = run.tries ?? [run.time]
  const details = [`ERR_SOURCE_MISSING: brak pliku ${run.file}`, `Katalog: \\\\optima-exp\\hr\\out · próby: ${tries.length} · ostatnia: ${tries[tries.length - 1]}:04`, `ID zadania: imp-${run.id.replace(/-/g, '')}-0200`]
  return (
    <>
      <DetailHead run={run} meta={`${run.long.split(', ')[0]}, ${run.time} · przerwany po ${run.total ?? run.duration}`} />
      <div className="page">
        <Summary run={run} title="Podsumowanie" />
        <section className="ihr-fail" aria-labelledby="ihr-fail-h">
          <h2 id="ihr-fail-h"><Icon name="x-circle" size={18} />Import nie został wykonany</h2>
          <p>{tries.length > 1 ? 'Do 02:15 w' : 'W'} katalogu wymiany nie pojawił się plik eksportu z Optimy. MS DOS próbował {tries.length === 1 ? '1 raz' : `${tries.length} razy`} ({tries.join(', ')}). Żaden pracownik nie został dodany ani zmieniony.</p>
          <div className="ihr-tech"><span>Szczegóły dla IT</span>{details.map(d => <code key={d} className="mono">{d}</code>)}</div>
          <div className="ihr-act">
            <button className="btn btn-primary" onClick={() => notify('Import uruchomiony. Wynik pojawi się w historii za około 2 minuty')}><Icon name="repeat" size={14} />Ponów import teraz</button>
            <button className="btn btn-secondary" onClick={() => { navigator.clipboard?.writeText(details.join('\n')).catch(() => {}); notify('Skopiowano szczegóły błędu') }}><Icon name="copy" size={14} />Kopiuj szczegóły</button>
          </div>
        </section>
        {lastOk && (
          <InsetCard icon="clock" title="Aktualne dane w MS DOS">
            <div className="r">
              <Status tone="ok">Udany</Status>
              <span className="two ihr-t2">Ostatni udany import: {lastOk.long.split(', ')[1].replace(/ \d{4}$/, '')}, {lastOk.time}. Następny: jutro, 02:00.</span>
              <a className="btn btn-ghost btn-sm" href={`#/import-hr/${lastOk.id}`}>Zobacz import z {lastOk.date.split(', ')[1].replace(/ \d{4}$/, '')}<Icon name="arrow-right" size={14} /></a>
            </div>
          </InsetCard>
        )}
      </div>
    </>
  )
}
