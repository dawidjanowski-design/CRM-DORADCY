import { go, useApp } from '../store'
import { Empty, Icon, InsetCard, PageHead } from '../components/ui'
import { Fields, Grid, Metrics, RecHead, RecordLayout, SideSec, Tabs, Tag, Tile, V, useSoon } from '../components/Record'
import { FIZ as F } from '../data/rekordy'

/* Profil emisji FIZ (brief: Profil emisji). Trasa: #/emisja-fiz?tab=warunki|sprzedaz|mifid|zapisy|kdpw|historia.
   Dane: „emisja FIZ.html” z ERP. Pola z Sidomy tylko do odczytu, trwała korekta w Sidomie (brief). */

const TABS = [
  { id: 'warunki', label: 'Warunki emisji' },
  { id: 'sprzedaz', label: 'Sprzedaż i dokumenty' },
  { id: 'mifid', label: 'MiFID produktu' },
  { id: 'zapisy', label: 'Zapisy i transakcje', count: 0 },
  { id: 'kdpw', label: 'KDPW' },
  { id: 'historia', label: 'Zdarzenia i historia' },
]
const SIDOMA = 'Pola z Sidomy są tylko do odczytu. Trwałą korektę wprowadź w Sidomie, a MS DOS pobierze ją z następnym importem.'

export function EmisjaFiz() {
  const { route } = useApp()
  const tab = TABS.some(t => t.id === route.params.get('tab')) ? route.params.get('tab')! : 'warunki'
  const soon = useSoon()

  const side = (
    <>
      <SideSec title="Wyliczenie wartości emisji" rows={[
        ['Liczba certyfikatów', <V v={null} />], ['× Nominał', '0,00 zł'], ['= Wynik', <span className="muted">brak liczby certyfikatów</span>], ['W rekordzie', F.value],
      ]}><p className="rc-sum">Wartość emisji FIZ = liczba certyfikatów × nominał.</p></SideSec>
      <SideSec title="MiFID II produktu" open={false} summary="Horyzont i grupy docelowe: brak w rekordzie" rows={F.mifid.map(([l, v]) => [l, <V v={v} />])} />
      <SideSec title="Proces wysyłki PN" open={false} summary="Numerowanie i automatyczna wysyłka: brak w rekordzie" rows={F.pn.map(([l, v]) => [l, <V v={v} />])} />
      <SideSec title="KDPW · seis.reg.001.02" open={false} summary="Certyfikaty inwestycyjne na okaziciela · zatwierdzenie prospektu emisji">
        <button className="link rc-more" onClick={() => go('emisja-fiz?tab=kdpw')}>Wszystkie pola KDPW</button>
      </SideSec>
    </>
  )

  const zapisy = (
    <InsetCard icon="check-square" title="Zapisy na FIZ" count={0} right={<button className="btn btn-ghost btn-sm" onClick={() => soon('dodawanie zapisu')}><Icon name="plus" size={14} />Dodaj zapis</button>}>
      <Grid label="Zapisy na FIZ" cols="minmax(170px,1fr) 90px 150px 120px 130px" head={['Nazwa', 'Numer PN', { t: 'Wartość certyfikatów', r: true }, { t: 'Wartość blokady', r: true }, 'Zapis skuteczny?']} rows={[]} />
      <div className="rc-none"><b>Brak zapisów na tę serię</b></div>
    </InsetCard>
  )

  return (
    <>
      <PageHead icon="layers" title={`${F.issuer} seria ${F.series}`} meta={`Emisje FIZ · ${F.pos}`}>
        <button className="btn btn-ghost" onClick={() => soon('historia zmian emisji')}><Icon name="clock" size={14} />Historia zmian</button>
        <button className="btn btn-secondary" onClick={() => soon('sprawdzenie adresatów PN')}><Icon name="send" size={14} />Sprawdź adresatów PN</button>
        <button className="btn btn-primary" onClick={() => soon('dodawanie zapisu')}><Icon name="plus" size={14} />Dodaj zapis</button>
      </PageHead>
      <RecordLayout side={side}>
        <RecHead lead={<Tile icon="layers" tone="violet" />} title={`Seria ${F.series}`} tags={<Tag tone="violet" dot={false}>Certyfikaty FIZ</Tag>}
          crumb={<><Icon name="briefcase" size={14} /><span>{F.issuer}</span><Icon name="chevron-right" size={14} className="rc-chev" /><span className="muted">Emisje FIZ</span></>}
          meta={[{ icon: 'hash', text: `ISIN ${F.isin}` }, { icon: 'dollar-sign', text: F.currency }, { icon: 'globe', text: `Typ oferty: ${F.offer}` }, { icon: 'calendar', text: `Subskrypcja ${F.subFrom} – ${F.subTo}` }]}
          sub={`Źródło: Sidoma (opis: „import z Sidoma”) · rekord ${F.pos}`} />

        <InsetCard icon="bar-chart-2" title="Emisja w liczbach">
          <Metrics wide={232} items={[
            { label: 'Wartość emisji', value: F.value },
            { label: 'Subskrypcja', value: F.subFrom, sub: `do ${F.subTo}` },
            { label: 'Data przydziału', value: '—', sub: 'Brak w rekordzie', muted: true },
            { label: 'Zapisy', value: '0', sub: 'Brak wyników' },
          ]} />
        </InsetCard>

        <Tabs base="emisja-fiz" tabs={TABS} active={tab} />

        {tab === 'warunki' && <>
          <InsetCard icon="file-text" title="Warunki emisji" right={<span className="rc-hint">Sidoma · tylko odczyt</span>}><Fields rows={F.terms} note={SIDOMA} /></InsetCard>
          {zapisy}
        </>}
        {tab === 'sprzedaz' && <InsetCard icon="file-text" title="Sprzedaż i dokumenty"><Empty icon="file-text" title="Brak w rekordzie" hint="Rekord emisji w ERP nie zawiera dokumentów sprzedażowych." /></InsetCard>}
        {tab === 'mifid' && <InsetCard icon="shield" title="Informacje związane z MiFID II"><Fields rows={F.mifid} /></InsetCard>}
        {tab === 'zapisy' && <>
          {zapisy}
          <InsetCard icon="trending-up" title="Transakcje" count={0}><Empty icon="trending-up" title="Brak wyników" hint="Brak transakcji i transakcji RW CI dla tej serii." /></InsetCard>
        </>}
        {tab === 'kdpw' && <>
          <InsetCard icon="upload" title="Komunikat seis.reg.001.02 – wniosek o rejestrację"><Fields rows={F.kdpw} /></InsetCard>
          <InsetCard icon="send" title="Proces wysyłki propozycji nabycia"><Fields rows={F.pn} /></InsetCard>
        </>}
        {tab === 'historia' && <InsetCard icon="clock" title="Zdarzenia i historia"><Empty icon="clock" title="Brak wyników" hint="W rekordzie nie ma zdarzeń ani wpisów historii." /></InsetCard>}
      </RecordLayout>
    </>
  )
}
