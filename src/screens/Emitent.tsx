import { useApp } from '../store'
import { Empty, Icon, InsetCard, PageHead } from '../components/ui'
import { Fields, Grid, RecHead, RecordLayout, SideSec, Tabs, Tag, Tile, V, useSoon } from '../components/Record'
import { EMITENT as E } from '../data/rekordy'

/* Profil emitenta (brief: Profil emitenta). Trasa: #/emitent?tab=serie|dane|kontakty|aml|powiazania|historia.
   Dane: emitent.html z ERP (EMITENT ALFA); prawie wszystkie pola rejestrowe są w rekordzie puste. */

const TABS = [
  { id: 'serie', label: 'Serie i emisje', count: E.series.length },
  { id: 'dane', label: 'Dane rejestrowe' },
  { id: 'kontakty', label: 'Kontakty do wysyłek', count: 0 },
  { id: 'aml', label: 'Weryfikacja AML' },
  { id: 'powiazania', label: 'Powiązania' },
  { id: 'historia', label: 'Historia' },
]

export function Emitent() {
  const { route } = useApp()
  const tab = TABS.some(t => t.id === route.params.get('tab')) ? route.params.get('tab')! : 'serie'
  const soon = useSoon()
  const addContact = () => soon('dodawanie kontaktu do wysyłek')

  const side = (
    <>
      <SideSec title="Kontakty do wysyłek" count={0}>
        <p className="rc-sum">Brak adresu e-mail do tabel i wezwań</p>
        <button className="link rc-more" onClick={addContact}>Dodaj kontakt</button>
      </SideSec>
      <SideSec title="Dane rejestrowe" rows={E.registry.map(([l, v]) => [l, <V v={v} />])} />
      <SideSec title="Adresy" open={false} summary="Korespondencyjny i dostawy: brak w rekordzie" rows={[['Korespondencyjny', <V v={null} />], ['Dostawy', <V v={null} />]]} />
      <SideSec title="Więcej informacji" open={false} summary="Rodzaj partnera, branża, kampania, ocena: brak w rekordzie" rows={E.more.map(([l, v]) => [l, <V v={v} />])} />
      <SideSec title="Powiązania" open={false} summary="Produkty: Obligacja · klienci, restrykcje, zgłoszenia IT: 0" rows={E.relations.map(([l, v]) => [l, <span className="num">{v}</span>])} />
    </>
  )

  return (
    <>
      <PageHead icon="briefcase" title={E.name} meta={`Partnerzy · ${E.pos}`}>
        <button className="btn btn-ghost" onClick={() => soon('historia zmian partnera')}><Icon name="clock" size={14} />Historia zmian</button>
        <button className="btn btn-secondary" onClick={() => soon('edycja danych partnera')}><Icon name="edit-3" size={14} />Edytuj dane</button>
        <button className="btn btn-primary" onClick={() => soon('tworzenie serii')}><Icon name="plus" size={14} />Utwórz serię</button>
      </PageHead>
      <RecordLayout side={side}>
        <RecHead lead={<Tile icon="briefcase" />} title={E.name} tags={<Tag dot={false}>Import z Sidoma</Tag>}
          meta={[{ icon: 'map-pin', text: 'Miejscowość: brak w rekordzie' }, { icon: 'hash', text: 'NIP, KRS, LEI: brak w rekordzie' }, { icon: 'user', text: 'Przypisane do: brak' }]}
          sub={`Opis rekordu: „${E.note}” · rekord ${E.pos}`} />

        <div className="rc-alert" role="status">
          <Icon name="alert-circle" size={16} />
          <span>Brak adresu e-mail do tabel odsetkowych i wezwań do zapłaty (pole „Adres e-mail”: --Brak--).</span>
          <button className="btn btn-secondary btn-sm" onClick={addContact}><Icon name="plus" size={14} />Dodaj kontakt</button>
        </div>

        <Tabs base="emitent" tabs={TABS} active={tab} />

        {tab === 'serie' && (
          <InsetCard icon="layers" title="Serie" count={E.series.length} right={<button className="btn btn-ghost btn-sm" onClick={() => soon('tworzenie serii')}><Icon name="plus" size={14} />Utwórz serię</button>}>
            <Grid label="Serie emitenta" cols="minmax(240px,1fr) 180px 44px" head={[{ t: 'Nazwa', icon: 'layers' }, 'Data modyfikacji', '']}
              rows={E.series.map(s => [<button className="link trunc" onClick={() => soon('karta serii obligacji')}>{s.name}</button>, <span className="num">{s.modified}</span>, <Icon name="chevron-right" size={16} className="rc-chev" />])} />
          </InsetCard>
        )}
        {tab === 'dane' && <InsetCard icon="file-text" title="Dane rejestrowe" right={<span className="rc-hint">Opis: {E.note}</span>}><Fields rows={E.registryFull} /></InsetCard>}
        {tab === 'kontakty' && <InsetCard icon="mail" title="Kontakty do wysyłek" count={0}>
          <Empty icon="inbox" title="Brak kontaktów do tabel i wezwań" hint="Dodaj adres e-mail emitenta do tabel odsetkowych i wezwań oraz adres kopii wewnętrznej."
            action={<button className="btn btn-secondary" onClick={addContact}><Icon name="plus" size={14} />Dodaj kontakt</button>} />
        </InsetCard>}
        {tab === 'aml' && <InsetCard icon="shield" title="Weryfikacja AML"><Empty icon="shield" title="Brak w rekordzie" hint="Rekord emitenta w ERP nie zawiera wyniku weryfikacji AML." /></InsetCard>}
        {tab === 'powiazania' && <InsetCard icon="git-merge" title="Powiązania"><Fields rows={E.relations} /></InsetCard>}
        {tab === 'historia' && <InsetCard icon="clock" title="Historia"><Empty icon="clock" title="Brak wyników" hint="W rekordzie nie ma wpisów historii ani wydarzeń." /></InsetCard>}
      </RecordLayout>
    </>
  )
}
