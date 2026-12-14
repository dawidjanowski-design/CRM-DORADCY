import { useState } from 'react'
import { go, useApp } from '../store'
import { Avatar, Dialog, Icon, InsetCard, PageHead, Segmented } from '../components/ui'
import { FieldCards, Fields, Grid, Metrics, V, RecHead, RecordLayout, SideSec, Tabs, Tag, useSoon } from '../components/Record'
import {
  ACCOUNTS_OWN, ACCOUNTS_REP, AML, DANE_KLIENTA, HISTORIA, KLIENT as K, MIFID, OSINT, PORTFEL as PF, TRANSAKCJE, ZAPISY, ZGODY, ZGODY_META, ZLECENIA, type Account,
} from '../data/rekordy'

/* Karta klienta (brief: Profil klienta). Doradca rozmawia z klientem i od razu widzi portfel, MiFID i AML.
   Trasa: #/klient?tab=przeglad|rachunki|dane|mifid|zgody. Dane: klient.html z ERP. */

const TABS = [
  { id: 'przeglad', label: 'Przegląd i kontakt' },
  { id: 'rachunki', label: 'Rachunki i portfel', count: ACCOUNTS_OWN.length + ACCOUNTS_REP.length },
  { id: 'dane', label: 'Dane klienta' },
  { id: 'mifid', label: 'MiFID i AML' },
  { id: 'zgody', label: 'Zgody, dokumenty i historia' },
]

type Plan = { topic: string; kind: 'telefon' | 'spotkanie'; date: string; time: string; who: string }

export function Klient() {
  const { route, notify } = useApp()
  const tab = TABS.some(t => t.id === route.params.get('tab')) ? route.params.get('tab')! : 'przeglad'
  const soon = useSoon()
  const [planOpen, setPlanOpen] = useState(false)
  const [plan, setPlan] = useState<Plan | null>(null)
  const [report, setReport] = useState(false)
  const [reason, setReason] = useState('')

  const side = (
    <>
      <SideSec title="Kontakt" rows={[
        ['Preferowany', K.contactPref],
        ['Ostatni kontakt', HISTORIA.rows[0].when],
        ['Najbliższy', plan
          ? <span>{plan.date.split('-').reverse().join('.')}, {plan.time}<span className="muted"> · {plan.kind === 'telefon' ? 'telefon' : 'spotkanie'}</span></span>
          : <button className="link" onClick={() => setPlanOpen(true)}>Zaplanuj kontakt</button>],
      ]} />
      <SideSec title="MiFID II" rows={[
        ['Status', <Tag tone="ok">Aktualna</Tag>], ['Ważna do', '30.06.2027'], ['Grupa docelowa', 'Akumulacyjna rozszerzona'], ['Horyzont', 'powyżej 6 lat'], ['Kwota docelowa', 'od 300.000,00'],
      ]} />
      <SideSec title="AML" rows={[['Poziom ryzyka', 'Ryzyko normalne'], ['Status OSINT', 'Sprawdzone automatycznie'], ['Ostatni przebieg', '10.12.2026, 03:30']]} />
      <SideSec title="Dane klienta" open={false} summary={K.summary}>
        <button className="link rc-more" onClick={() => go('klient?tab=dane')}>Wszystkie dane klienta</button>
      </SideSec>
      <SideSec title="Pozyskanie" open={false} summary={K.acquisition} rows={[['Źródło', 'Marketing'], ['Szczegóły źródła', 'Sidoma'], ['Właściciel rekordu', 'FX DM']]} />
      <SideSec title="Zgody marketingowe" count={ZGODY.length} open={false} summary={`Formularz zgód podpisany ${K.consentsSigned}`}>
        <button className="link rc-more" onClick={() => go('klient?tab=zgody')}>Zobacz zgody</button>
      </SideSec>
    </>
  )

  return (
    <>
      <PageHead icon="users" title={K.name} meta={`Klienci · ${K.pos}`}>
        <button className="btn btn-ghost" onClick={() => setReport(true)}><Icon name="alert-circle" size={14} />Zgłoś do Compliance</button>
        <button className="btn btn-secondary" onClick={() => soon('dodawanie notatki')}><Icon name="edit-3" size={14} />Dodaj notatkę</button>
        <button className="btn btn-primary" onClick={() => setPlanOpen(true)}><Icon name="calendar" size={14} />Zaplanuj kontakt</button>
      </PageHead>
      <RecordLayout side={side}>
        <RecHead lead={<Avatar initials={K.initials} color={2} size={56} />} title={K.name}
          tags={<><Tag tone="ok">Rachunek aktywny</Tag><Tag tone="info">{K.status}</Tag></>}
          meta={[{ icon: 'phone', text: <span className="num">{K.phone}</span> }, { icon: 'mail', text: K.email }, { icon: 'user', text: `Doradca: ${K.advisor}` }]} />

        {tab === 'przeglad' && (
          <InsetCard icon="bar-chart-2" title="Portfel klienta"
            right={<><span className="rc-hint">Stan na dzień {PF.asOf} · Sidoma-Rachunki</span>
              <button className="btn btn-ghost btn-sm" onClick={() => go('klient?tab=rachunki')}>Zobacz rachunki i pozycje<Icon name="arrow-right" size={14} /></button></>}>
            <Metrics items={[
              { label: 'Wartość portfela', value: PF.total, sub: 'Razem (PLN+EUR+USD)' },
              { label: 'Papiery wartościowe', value: PF.papers, sub: <Composition rows={[['Obligacje', PF.bonds, 'b'], ['Pozostałe', PF.other, 'o']]} /> },
              { label: 'Gotówka', value: PF.cash, sub: <span className="rc-comp">{([['Środki w drodze', PF.inTransit], ['Blokady', PF.blocked]] as const).map(([l, v]) => <span key={l} className="rc-leg rc-leg-plain">{l}<b className="num"><V v={v} /></b></span>)}</span> },
            ]} />
            <p className="rc-note"><Icon name="info" size={14} />Rachunek {ACCOUNTS_REP[0].no}, w którym klient jest reprezentantem, nie wlicza się do sumy portfela.</p>
          </InsetCard>
        )}

        <Tabs base="klient" tabs={TABS} active={tab} />

        {tab === 'przeglad' && <>
          <History />
          <InsetCard icon="check-square" title="Zapisy na obligacje" count={ZAPISY.total}
            right={<button className="btn btn-ghost btn-sm" onClick={() => soon('lista zapisów klienta')}>Wszystkie zapisy<Icon name="arrow-right" size={14} /></button>}>
            <Grid label="Zapisy na obligacje" cols="minmax(200px,1fr) 64px 112px 96px 76px 112px"
              head={[{ t: 'Emisja', icon: 'layers' }, 'Nr PN', { t: 'Wartość zapisu', r: true }, 'Przyjęto', { t: 'Przydział', r: true }, { t: 'Wartość przydz.', r: true }]}
              rows={ZAPISY.rows.map(r => [<span className="trunc">{r[0]}</span>, <span className="num">{r[1]}</span>, r[2], <span className="num">{r[3]}</span>, r[4], r[5]])} />
          </InsetCard>
        </>}

        {tab === 'rachunki' && <>
          <InsetCard icon="briefcase" title="Rachunki własne" count={ACCOUNTS_OWN.length} right={<span className="rc-hint">Liczone do portfela: {PF.total}</span>}>
            <Accounts list={ACCOUNTS_OWN} expandable />
          </InsetCard>
          <InsetCard icon="user-check" title="Pełnomocnik lub reprezentant" count={ACCOUNTS_REP.length} right={<span className="rc-hint">Poza sumą portfela</span>}>
            <Accounts list={ACCOUNTS_REP} />
          </InsetCard>
          <InsetCard icon="repeat" title="Zlecenia" count={ZLECENIA.total} right={<button className="btn btn-ghost btn-sm" onClick={() => soon('lista zleceń klienta')}>Wszystkie<Icon name="arrow-right" size={14} /></button>}>
            <Grid label="Zlecenia" cols="minmax(200px,1fr) 80px 64px 112px 104px 120px"
              head={['Nazwa', 'Kierunek', { t: 'Liczba', r: true }, { t: 'Wartość', r: true }, { t: 'Zrealizowano', r: true }, { t: 'Wartość zreal.', r: true }]}
              rows={ZLECENIA.rows.map(r => [<span className="trunc">{r[0]}</span>, <Tag dot={false}>{r[1]}</Tag>, r[2], r[3], r[4], r[5]])} />
          </InsetCard>
          <InsetCard icon="trending-up" title="Transakcje" count={TRANSAKCJE.total} right={<button className="btn btn-ghost btn-sm" onClick={() => go('transakcje')}>Wszystkie<Icon name="arrow-right" size={14} /></button>}>
            <Grid label="Transakcje" cols="104px minmax(140px,1fr) 104px 64px 140px"
              head={['Rozliczenie', 'Instrument', 'Kierunek', { t: 'Liczba', r: true }, { t: 'Wartość nominalna', r: true }]}
              rows={TRANSAKCJE.rows.map(r => [<span className="num muted">{r[0]}</span>, r[1], <Tag tone={r[2] === 'Kupno' ? 'ok' : 'danger'} dot={false}>{r[2]}</Tag>, r[3], r[4]])} />
          </InsetCard>
        </>}

        {tab === 'dane' && <FieldCards note="Klient ma rachunek: telefon, e-mail i dane identyfikacyjne są tylko do odczytu. Zmianę wprowadź w Sidomie."
          groups={DANE_KLIENTA.map((g, i) => ({ ...g, icon: ['user', 'hash', 'globe', 'layers'][i] }))} />}

        {tab === 'mifid' && <FieldCards groups={[{ title: 'Ocena MiFID II', icon: 'award', rows: MIFID }, { title: 'AML', icon: 'shield', rows: AML }, { title: 'OSINT', icon: 'search', rows: OSINT }]} />}

        {tab === 'zgody' && <>
          <InsetCard icon="check-circle" title="Zgody" count={ZGODY.length}><Fields rows={[...ZGODY, ...ZGODY_META]} /></InsetCard>
          <History />
        </>}
      </RecordLayout>

      <PlanDialog open={planOpen} onClose={() => setPlanOpen(false)} onSave={p => { setPlan(p); setPlanOpen(false); notify(`Zaplanowano ${p.kind === 'telefon' ? 'telefon' : 'spotkanie'}: ${p.date.split('-').reverse().join('.')}, ${p.time}`) }} />
      <Dialog open={report} onClose={() => setReport(false)} title="Zgłoś do Compliance" sub={`Zgłoszenie dotyczy klienta ${K.name}. Compliance odpowie w sprawie w module Compliance.`}
        footer={<><button className="btn btn-ghost" onClick={() => setReport(false)}>Anuluj</button>
          <button className="btn btn-primary" disabled={!reason.trim()} onClick={() => { setReport(false); setReason(''); notify('Wysłano zgłoszenie do Compliance') }}>Wyślij zgłoszenie</button></>}>
        <div className="field"><label htmlFor="rep">Opis sprawy</label>
          <textarea id="rep" className="textarea" value={reason} onChange={e => setReason(e.target.value)} placeholder="Co zauważyłeś i kiedy" /></div>
      </Dialog>
    </>
  )
}

function Composition({ rows }: { rows: [string, string, 'b' | 'c' | 'o'][] }) {
  return (
    <span className="rc-comp">
      <span className="rc-bar" aria-hidden="true">{rows.map(([l, , k]) => k !== 'o' && <i key={l} className={`k-${k}`} />)}</span>
      {rows.map(([l, v, k]) => <span key={l} className="rc-leg"><i className={`k-${k}`} />{l}<b className="num">{v}</b></span>)}
    </span>
  )
}

function History() {
  const soon = useSoon()
  return (
    <InsetCard icon="clock" title="Historia kontaktów" count={HISTORIA.total}
      right={<button className="btn btn-ghost btn-sm" onClick={() => soon('dodawanie notatki')}><Icon name="plus" size={14} />Dodaj notatkę</button>}>
      <div className="rows">
        {HISTORIA.rows.map((h, i) => (
          <div key={i} className="r rc-hist">
            <span className="tile lg"><Icon name="file-text" size={14} /></span>
            <span className="two"><span className="trunc">{h.title}</span><span className="meta">{h.who}</span></span>
            {h.unread && <Tag tone="info">Nieprzeczytane</Tag>}
            <span className="when">{h.when}</span>
          </div>
        ))}
      </div>
    </InsetCard>
  )
}

function Accounts({ list, expandable }: { list: Account[]; expandable?: boolean }) {
  const [open, setOpen] = useState<string | null>(expandable ? list[0]?.no ?? null : null)
  const cols = '44px minmax(160px,1fr) 110px 100px 130px 140px'
  return (
    <div className="rc-scroll">
      <div className="tbl rc-tbl rc-acc" role="table" aria-label="Rachunki" style={{ ['--cols' as string]: cols }}>
        <div className="tr th" role="row"><div role="columnheader" aria-label="Rozwiń" /><div role="columnheader"><Icon name="hash" size={14} />Rachunek</div>
          <div role="columnheader">Rola</div><div role="columnheader">Status</div><div role="columnheader" className="r-al">Papiery</div><div role="columnheader" className="r-al">Razem</div></div>
        {list.map(a => {
          const isOpen = open === a.no
          const Row = expandable ? 'button' : 'div'
          return (
            <div key={a.no} className={`rc-acc-row ${isOpen ? 'open' : ''}`} role="rowgroup">
              <Row className="tr" role="row" {...(expandable ? { type: 'button' as const, 'aria-expanded': isOpen, onClick: () => setOpen(isOpen ? null : a.no) } : {})}>
                <div role="cell" className="rc-chev-c"><Icon name={expandable ? 'chevron-down' : 'chevron-right'} size={16} className="rc-chev" /></div>
                <div role="cell" className="two"><span className="num">{a.no}</span><span className="meta">Zmieniono {a.modified}</span></div>
                <div role="cell"><Tag tone={a.role === 'Reprezentant' ? 'violet' : 'plain'} dot={false}>{a.role}</Tag></div>
                <div role="cell"><Tag tone="ok">{a.status}</Tag></div>
                <div role="cell" className="r-al num">{a.papers}</div>
                <div role="cell" className={`r-al num ${a.role === 'Reprezentant' ? 'muted' : 'rc-strong'}`}>{a.total}</div>
              </Row>
              {isOpen && a.pln && (
                <div className="rc-acc-exp" role="row">
                  <div className="rc-acc-card" role="cell">
                    <div className="rc-metric rc-pln">
                      <span className="rc-ml">Razem w PLN</span><span className="rc-mv num">{a.pln}</span>
                      <Composition rows={[['Obligacje', a.bonds!, 'b'], ['Gotówka', a.cash, 'c'], ['Pozostałe', a.other!, 'o']]} />
                    </div>
                    <div className="rc-metric"><span className="rc-ml">Razem w EUR</span><span className="rc-mv num">{a.eur}</span></div>
                    <div className="rc-metric"><span className="rc-ml">Razem (PLN+EUR+USD)</span><span className="rc-mv num">{a.total}</span><span className="rc-ms">Stan na dzień {a.asOf}</span></div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function PlanDialog({ open, onClose, onSave }: { open: boolean; onClose: () => void; onSave: (p: Plan) => void }) {
  const { user } = useApp()
  const [p, setP] = useState<Plan>({ topic: '', kind: 'telefon', date: '', time: '', who: user.name })
  const ok = p.topic.trim() && p.date && p.time
  return (
    <Dialog open={open} onClose={onClose} title="Zaplanuj kontakt" sub={`Termin pojawi się na karcie klienta i w kalendarzu osoby odpowiedzialnej.`}
      footer={<><button className="btn btn-ghost" onClick={onClose}>Anuluj</button><button className="btn btn-primary" disabled={!ok} onClick={() => onSave(p)}>Zapisz termin</button></>}>
      <div className="field"><label htmlFor="pl-t">Temat</label><input id="pl-t" className="input" value={p.topic} onChange={e => setP({ ...p, topic: e.target.value })} placeholder="np. omówienie portfela" /></div>
      <div className="field"><span className="flabel">Forma</span>
        <Segmented label="Forma kontaktu" value={p.kind} onChange={kind => setP({ ...p, kind })} options={[{ value: 'telefon', label: 'Telefon', icon: 'phone' }, { value: 'spotkanie', label: 'Spotkanie', icon: 'users' }]} /></div>
      <div className="rc-two">
        <div className="field"><label htmlFor="pl-d">Data</label><input id="pl-d" type="date" className="input" value={p.date} onChange={e => setP({ ...p, date: e.target.value })} /></div>
        <div className="field"><label htmlFor="pl-h">Godzina</label><input id="pl-h" type="time" className="input" value={p.time} onChange={e => setP({ ...p, time: e.target.value })} /></div>
      </div>
      <div className="field"><label htmlFor="pl-w">Osoba odpowiedzialna</label><input id="pl-w" className="input" value={p.who} onChange={e => setP({ ...p, who: e.target.value })} /></div>
    </Dialog>
  )
}
