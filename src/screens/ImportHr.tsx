import { useMemo, useState } from 'react'
import { go, useApp } from '../store'
import { OP_TONE, REJECTED, ROWS, RUNS, type Run } from '../data/importHr'
import { Avatar, Drawer, Empty, Icon, InsetCard, PageHead, Segmented, Status } from '../components/ui'
import { FilterPill } from '../components/Table'

/* Import z HR (Optima): historia importów, szczegóły importu (zaimportowane / niezaimportowane), szuflada wiersza,
   widok z ograniczonymi danymi i import nieudany. Projekt: Figma ERP-UI, sekcja „Import z HR”; ten sam układ w Storybooku.
   Trasy: #/import-hr, #/import-hr/<id>[?tab=bledy][&wiersz=<ID Optima>][&widok=ograniczony] */

const nf = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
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
  const tiles: [string, string, string?][] = [
    ['Wierszy w pliku', failed ? '–' : nf(run.inFile)], ['Dodani', failed ? '–' : String(run.added)], ['Zmienieni', failed ? '–' : String(run.changed)],
    ['Usunięci (dezaktywowani)', failed ? '–' : String(run.removed)], ['Odrzuceni', failed ? '–' : String(run.rejected), !failed && run.rejected ? 'bad' : undefined],
  ]
  return (
    <InsetCard icon={title === 'Ostatni import' ? 'clock' : 'bar-chart-2'} title={title} right={right}>
      <div className="ihr-head">
        <Status tone={failed ? 'danger' : 'ok'}>{failed ? 'Błąd' : 'Udany'}</Status>
        <b>{run.long}, {run.time}</b>
        <span className="muted">{failed ? `Przerwany po ${run.duration} · oczekiwany plik ${run.file}` : `Trwał ${run.duration} · plik ${run.file}`}</span>
      </div>
      <div className="ihr-tiles">
        {tiles.map(([l, v, t]) => <div key={l}><span>{l}</span><b className={`num ${failed ? 'dim' : t ?? ''}`}>{v}</b></div>)}
      </div>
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

/* ---------- 1. historia importów ---------- */
function History() {
  const { notify } = useApp()
  const [onlyIssues, setOnlyIssues] = useState(false)
  const runs = onlyIssues ? RUNS.filter(r => r.status === 'error' || r.rejected > 0) : RUNS
  const cols = '180px 108px 92px 104px 100px 108px 104px minmax(160px,1fr) 44px'
  const n = (v: number, run: Run, bad = false) => <span className={`num ${run.status === 'error' || v === 0 ? 'dim' : bad ? 'ihr-bad' : ''}`}>{run.status === 'error' ? '–' : v}</span>
  return (
    <>
      <PageHead icon="download" title="Import z HR" meta="Optima · codziennie o 02:00">
        <button className="btn btn-secondary" onClick={() => notify('Raport importów zostanie pobrany jako CSV')}><Icon name="download" size={14} />Pobierz raport CSV</button>
      </PageHead>
      <div className="page">
        <Summary run={RUNS[0]} title="Ostatni import" right={<a className="btn btn-ghost btn-sm" href={`#/import-hr/${RUNS[0].id}`}>Zobacz szczegóły<Icon name="arrow-right" size={14} /></a>} />
        <InsetCard icon="layers" title="Historia importów" count={runs.length}
          right={<button className={`tog ${onlyIssues ? 'on' : ''}`} aria-pressed={onlyIssues} onClick={() => setOnlyIssues(v => !v)}><Icon name="sliders" size={14} />Tylko z problemami</button>}>
          <div className="ihr-scroll">
            <div className="tbl ihr-tbl" role="table" aria-label="Historia importów" style={{ ['--cols' as string]: cols }}>
              <div className="tr th" role="row">
                {[['calendar', 'Data wykonania'], ['check-circle', 'Status'], ['plus', 'Dodani'], ['edit-3', 'Zmienieni'], ['trash-2', 'Usunięci'], ['x-circle', 'Odrzuceni'], ['clock', 'Czas'], ['info', 'Uwagi']]
                  .map(([i, l]) => <div key={l} role="columnheader"><Icon name={i} size={14} />{l}</div>)}
                <div role="columnheader" aria-label="Otwórz" />
              </div>
              {runs.map(r => (
                <a key={r.id} className="tr ihr-row" role="row" href={`#/import-hr/${r.id}`} aria-label={`Import z ${r.date}`}>
                  <div role="cell"><b>{r.date}</b></div>
                  <div role="cell"><Status tone={r.status === 'error' ? 'danger' : 'ok'}>{r.status === 'error' ? 'Błąd' : 'Udany'}</Status></div>
                  <div role="cell">{n(r.added, r)}</div><div role="cell">{n(r.changed, r)}</div><div role="cell">{n(r.removed, r)}</div><div role="cell">{n(r.rejected, r, true)}</div>
                  <div role="cell" className="num ihr-t3">{r.duration}</div>
                  <div role="cell" className={r.status === 'error' ? 'ihr-err' : 'ihr-warn'}>{r.note}</div>
                  <div role="cell"><Icon name="chevron-right" size={14} className="ihr-chev" /></div>
                </a>
              ))}
            </div>
          </div>
          {runs.length === 0 && <Empty icon="check-circle" title="Bez problemów" hint="Wszystkie importy z ostatnich dni przeszły bez odrzuconych wierszy." />}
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
  const restricted = p.get('widok') === 'ograniczony'
  const open = ROWS.find(r => r.id === p.get('wiersz'))
  const [q, setQ] = useState('')
  const [ops, setOps] = useState<string[]>(['Dodany', 'Zmieniony', 'Usunięty'])
  // zmiana zakładki, widoku lub wiersza: przez adres, żeby dało się podlinkować i wrócić strzałką
  const nav = (patch: Record<string, string | null>) => {
    const n = new URLSearchParams(p)
    for (const [k, v] of Object.entries(patch)) v === null ? n.delete(k) : n.set(k, v)
    const s = n.toString(); go(`import-hr/${run.id}${s ? '?' + s : ''}`)
  }

  const f = q.trim().toLowerCase()
  const rows = useMemo(() => ROWS.filter(r => (!ops.length || ops.includes(r.op)) && (!f || r.id.includes(f) || (!restricted && r.name.toLowerCase().includes(f)))), [ops, f, restricted])
  const rej = REJECTED.filter(r => !f || r.id.includes(f))
  const changed = run.added + run.changed + run.removed
  const unchanged = run.inFile - run.rejected - changed

  const okCols = restricted ? '140px 220px minmax(200px,1fr) 140px' : '120px minmax(220px,1.3fr) minmax(170px,1fr) 150px minmax(190px,1fr) 130px 130px'
  const errCols = '120px 130px 200px minmax(260px,1fr) 150px 150px'

  return (
    <>
      <DetailHead run={run} meta={`${run.long.split(', ')[0]}, ${run.time} · trwał ${run.duration}`}>
        <Segmented label="Podgląd uprawnień" value={restricted ? 'it' : 'kadry'} onChange={v => nav({ widok: v === 'it' ? 'ograniczony' : null, wiersz: null })}
          options={[{ value: 'kadry', label: 'Jako Kadry' }, { value: 'it', label: 'Jako IT' }]} />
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
            placeholder={tab === 'ok' && !restricted ? 'Szukaj po ID Optima lub nazwisku' : 'Szukaj po ID Optima'} aria-label="Szukaj wierszy" /></label>
          {tab === 'ok' && <FilterPill label="Operacja" multi selected={ops} onChange={setOps} allLabel="Wszystkie"
            opts={(['Dodany', 'Zmieniony', 'Usunięty', 'Bez zmian'] as const).map(o => ({ value: o, label: o, n: ROWS.filter(r => r.op === o).length }))} />}
        </div>

        {restricted && (
          <div className="ihr-note info" role="note">
            <Icon name="lock" size={16} />
            <div><b>Widzisz ograniczony zakres danych</b><span>Imiona i nazwiska, e-maile, stanowiska i daty zatrudnienia widzą tylko role Kadry i Administrator CBU.</span></div>
            <button className="btn btn-secondary" onClick={() => go('moje-dostepy?nowy=1')}><Icon name="unlock" size={14} />Poproś o dostęp</button>
          </div>
        )}

        {tab === 'ok' ? (
          <InsetCard icon="user" title="Wiersze zaimportowane" right={<span className="muted ihr-small">Pokazano {rows.length} z {changed} ze zmianami · {nf(unchanged)} bez zmian</span>}>
            <div className="ihr-scroll">
              <div className="tbl ihr-tbl" role="table" aria-label="Wiersze zaimportowane" style={{ ['--cols' as string]: okCols }}>
                <div className="tr th" role="row">
                  <div role="columnheader"><Icon name="hash" size={14} />ID Optima</div>
                  {restricted
                    ? <><div role="columnheader"><Icon name="layers" size={14} />Dział</div><div role="columnheader"><Icon name="edit-3" size={14} />Zmienione pola</div></>
                    : <>{[['user', 'Pracownik'], ['award', 'Stanowisko'], ['layers', 'Dział'], ['mail', 'E-mail'], ['calendar', 'Zatrudniony od']].map(([i, l]) => <div key={l} role="columnheader"><Icon name={i} size={14} />{l}</div>)}</>}
                  <div role="columnheader"><Icon name="repeat" size={14} />Operacja</div>
                </div>
                {rows.map(r => (
                  <button key={r.id} type="button" className={`tr ihr-row ${open?.id === r.id ? 'sel' : ''}`} role="row" onClick={() => nav({ wiersz: r.id })} aria-label={`Szczegóły wiersza ${r.id}`}>
                    <div role="cell" className="num ihr-t2">{r.id}</div>
                    {restricted
                      ? <><div role="cell" className="ihr-t2">{r.dept}</div><div role="cell" className={r.fields === '—' ? 'dim' : 'ihr-t2'}>{r.fields}</div></>
                      : <>
                          <div role="cell"><Avatar initials={r.initials} color={r.color} size={24} /><b className="trunc">{r.name}</b></div>
                          <div role="cell"><span className="trunc">{r.title}</span></div>
                          <div role="cell" className="ihr-t2">{r.dept}</div>
                          <div role="cell" className="ihr-t2"><span className="trunc">{r.email}</span></div>
                          <div role="cell" className="num ihr-t3">{r.since}</div>
                        </>}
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
            <InsetCard icon="x-circle" title="Wiersze niezaimportowane" right={<span className="muted ihr-small">{run.rejected} z {nf(run.inFile)} wierszy w pliku</span>}>
              {run.rejected === 0 ? <Empty icon="check-circle" title="Wszystkie wiersze zaimportowane" hint="W tym imporcie żaden wiersz nie został odrzucony." /> : (
                <div className="ihr-scroll">
                  <div className="tbl ihr-tbl" role="table" aria-label="Wiersze niezaimportowane" style={{ ['--cols' as string]: errCols }}>
                    <div className="tr th" role="row">
                      {[['hash', 'ID Optima'], ['file-text', 'Wiersz w pliku'], ['user', restricted ? 'Osoba' : 'Imię i nazwisko z pliku'], ['alert-circle', 'Powód błędu'], ['folder', 'Pole w pliku'], ['edit-3', 'Wartość w pliku']]
                        .map(([i, l]) => <div key={l} role="columnheader"><Icon name={i} size={14} />{l}</div>)}
                    </div>
                    {rej.map(r => (
                      <div key={r.id} className="tr" role="row">
                        <div role="cell" className="num ihr-t2">{r.id}</div>
                        <div role="cell" className="num ihr-t3">{nf(r.line)}</div>
                        <div role="cell">{restricted ? <span className="dim">ukryte</span> : <b>{r.name}</b>}</div>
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

      <Drawer open={!!open && !restricted} onClose={() => nav({ wiersz: null })} title={open ? `${open.name} · ${open.id}` : 'Wiersz importu'} icon="user"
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
    ['ID Optima', <span className="num">{row.id}</span>], ['Imię i nazwisko', row.name], ['E-mail służbowy', row.email], ['Telefon służbowy', <span className="num">{row.phone}</span>],
    ['Stanowisko', row.title], ['Dział', row.dept], ['Przełożony', row.boss], ['Data zatrudnienia', row.since], ['Forma zatrudnienia', row.contract],
    ['Status w Optimie', row.op === 'Usunięty' ? <Status tone="danger">Nieaktywny</Status> : <Status tone="ok">Aktywny</Status>],
  ]
  return (
    <div className="ihr-dw">
      <div className="ihr-who"><Avatar initials={row.initials} color={row.color} size={32} /><div><b>{row.name}</b><span className="muted">ID Optima {row.id} · wiersz {nf(row.line)} w pliku</span></div></div>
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
  const lastOk = RUNS.find(r => r.status === 'ok' && r.id < run.id)
  const details = [`ERR_SOURCE_MISSING: brak pliku ${run.file}`, 'Katalog: \\\\optima-exp\\hr\\out · próby: 3 · ostatnia: 02:10:04', `ID zadania: imp-${run.id.replace(/-/g, '')}-0200`]
  return (
    <>
      <DetailHead run={run} meta={`${run.long.split(', ')[0]}, ${run.time} · przerwany po ${run.duration}`} />
      <div className="page">
        <Summary run={run} title="Podsumowanie" />
        <section className="ihr-fail" aria-labelledby="ihr-fail-h">
          <h2 id="ihr-fail-h"><Icon name="x-circle" size={18} />Import nie został wykonany</h2>
          <p>Do 02:15 w katalogu wymiany nie pojawił się plik eksportu z Optimy. MS DOS próbował 3 razy (02:00, 02:05, 02:10). Żaden pracownik nie został dodany, zmieniony ani usunięty.</p>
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
              <span className="two ihr-t2">Dane pracowników pochodzą z importu z {lastOk.long.split(', ')[1]}, {lastOk.time}. Następna próba: jutro, 02:00.</span>
              <a className="btn btn-ghost btn-sm" href={`#/import-hr/${lastOk.id}`}>Zobacz import z {lastOk.date.split(', ')[1].replace(/ \d{4}$/, '')}<Icon name="arrow-right" size={14} /></a>
            </div>
          </InsetCard>
        )}
      </div>
    </>
  )
}
