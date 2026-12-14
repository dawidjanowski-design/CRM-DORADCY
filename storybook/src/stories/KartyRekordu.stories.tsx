import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import {
  AlertCircle, ArrowRight, BarChart2, Briefcase, Calendar, CheckSquare, ChevronDown, ChevronRight, Clock, DollarSign, FileText, Globe, Hash, Layers, Mail,
  MapPin, Pencil, Phone, Plus, Repeat, Send, TrendingUp, User, UserCheck, Users,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { AppShell } from '@/components/app-shell'
import { InsetCard, PageHeader } from '@/components/patterns'
import { CardNote, CompositionBar, DetailSection, FieldList, InlineAlert, MetricRow, RecordHeader, RecordLayout, RecordTabs, RecordTile, Val } from '@/components/record'
// te same dane co w prototypie (src/data/rekordy.ts), przepisane z zapisanych stron ERP
import { ACCOUNTS_OWN, ACCOUNTS_REP, EMITENT as E, FIZ as F, HISTORIA, KLIENT as K, PORTFEL as PF, TRANSAKCJE, ZAPISY, ZLECENIA } from '../../../src/data/rekordy'

/* Karty rekordu: klient, emitent, emisja FIZ (prototyp: #/klient, #/emitent, #/emisja-fiz).
   Figma ERP-UI, sekcja „Klient, emitent, emisja”. Dane wyłącznie z ERP, puste pola jako „Brak w rekordzie”. */
const meta: Meta = { title: 'Ekrany/Karty rekordu', parameters: { layout: 'fullscreen', options: { showPanel: false } } }
export default meta

const Screen = ({ section, item, head, children }: { section: string; item: string; head: React.ReactNode; children: React.ReactNode }) => (
  <AppShell section={section} item={item}><div className="min-h-0 flex-1 overflow-y-auto">{head}{children}</div></AppShell>
)
const R = ({ children }: { children: React.ReactNode }) => <span className="block text-right tabular-nums">{children}</span>
const CLIENT_TABS = [{ id: 'przeglad', label: 'Przegląd i kontakt' }, { id: 'rachunki', label: 'Rachunki i portfel', count: 2 }, { id: 'dane', label: 'Dane klienta' }, { id: 'mifid', label: 'MiFID i AML' }, { id: 'zgody', label: 'Zgody, dokumenty i historia' }]

const clientHead = (
  <PageHeader icon={<Users />} title={K.name} meta={`Klienci · ${K.pos}`}
    actions={<><Button variant="ghost"><AlertCircle />Zgłoś do Compliance</Button><Button variant="outline"><Pencil />Dodaj notatkę</Button><Button><Calendar />Zaplanuj kontakt</Button></>} />
)
const clientHero = (
  <RecordHeader lead={<span className="grid size-14 shrink-0 place-items-center rounded-full bg-avatar-3 text-[19px] font-semibold text-avatar-3-foreground">{K.initials}</span>} title={K.name}
    tags={<><Badge variant="success" dot>Rachunek aktywny</Badge><Badge variant="info" dot>{K.status}</Badge></>}
    meta={[{ icon: <Phone />, text: K.phone }, { icon: <Mail />, text: K.email }, { icon: <User />, text: `Doradca: ${K.advisor}` }]} />
)
const clientSide = (
  <>
    <DetailSection title="Kontakt" rows={[['Preferowany', K.contactPref], ['Ostatni kontakt', HISTORIA.rows[0].when], ['Najbliższy', <button className="font-medium text-highlight-foreground">Zaplanuj kontakt</button>]]} />
    <DetailSection title="MiFID II" rows={[['Status', <Badge variant="success" dot>Aktualna</Badge>], ['Ważna do', '30.06.2027'], ['Grupa docelowa', 'Akumulacyjna rozszerzona'], ['Horyzont', 'powyżej 6 lat'], ['Kwota docelowa', 'od 300.000,00']]} />
    <DetailSection title="AML" rows={[['Poziom ryzyka', 'Ryzyko normalne'], ['Status OSINT', 'Sprawdzone automatycznie'], ['Ostatni przebieg', '10.12.2026, 03:30']]} />
    <DetailSection title="Dane klienta" defaultOpen={false} summary={K.summary} />
    <DetailSection title="Pozyskanie" defaultOpen={false} summary={K.acquisition} />
    <DetailSection title="Zgody marketingowe" count={4} defaultOpen={false} summary={`Formularz zgód podpisany ${K.consentsSigned}`} />
  </>
)

export const Klient: StoryObj = {
  name: 'Klient – przegląd',
  parameters: { docs: { description: { story: 'Doradca rozmawia z klientem: nagłówek z kontaktem, portfel w trzech liczbach, historia kontaktów i zapisy. MiFID, AML i kontakt w panelu po prawej, reszta zwinięta.' } } },
  render: function Render() {
    const [tab, setTab] = useState('przeglad')
    return (
      <Screen section="klienci" item="Klienci" head={clientHead}>
        <RecordLayout side={clientSide}>
          {clientHero}
          <InsetCard icon={<BarChart2 />} title="Portfel klienta" right={<><span className="text-xs text-muted-foreground">Stan na dzień {PF.asOf} · Sidoma-Rachunki</span><Button variant="ghost" size="sm">Zobacz rachunki i pozycje<ArrowRight /></Button></>}>
            <MetricRow items={[
              { label: 'Wartość portfela', value: PF.total, sub: 'Razem (PLN+EUR+USD)' },
              { label: 'Papiery wartościowe', value: PF.papers, sub: <CompositionBar parts={[{ label: 'Obligacje', value: PF.bonds, amount: 178700.59, color: 'blue' }, { label: 'Pozostałe', value: PF.other, amount: 0, color: 'gray' }]} /> },
              { label: 'Gotówka', value: PF.cash, sub: <span className="mt-1.5 flex flex-col gap-1.5">{(['Środki w drodze', 'Blokady'] as const).map(l => <span key={l} className="flex items-center gap-1.5 text-xs text-tertiary-foreground">{l}<span className="ml-auto"><Val v={null} /></span></span>)}</span> },
            ]} />
            <CardNote>Rachunek {ACCOUNTS_REP[0].no}, w którym klient jest reprezentantem, nie wlicza się do sumy portfela.</CardNote>
          </InsetCard>
          <RecordTabs tabs={CLIENT_TABS} value={tab} onChange={setTab} />
          <InsetCard icon={<Clock />} title="Historia kontaktów" count={HISTORIA.total} right={<Button variant="ghost" size="sm"><Plus />Dodaj notatkę</Button>}>
            <ul>
              {HISTORIA.rows.map((h, i) => (
                <li key={i} className="flex items-center gap-3 border-b border-border px-4 last:border-b-0">
                  <span className="grid size-7 place-items-center rounded-lg bg-secondary text-tertiary-foreground [&>svg]:size-3.5"><FileText /></span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5 py-[13px]"><span className="truncate text-[13px] text-foreground">{h.title}</span><span className="text-xs text-muted-foreground">{h.who}</span></span>
                  {h.unread && <Badge variant="info" dot>Nieprzeczytane</Badge>}
                  <span className="text-xs whitespace-nowrap text-muted-foreground tabular-nums">{h.when}</span>
                </li>
              ))}
            </ul>
          </InsetCard>
          <InsetCard icon={<CheckSquare />} title="Zapisy na obligacje" count={ZAPISY.total} right={<Button variant="ghost" size="sm">Wszystkie zapisy<ArrowRight /></Button>}>
            <Table>
              <TableHeader><TableRow className="hover:bg-transparent"><TableHead>Emisja</TableHead><TableHead>Nr PN</TableHead><TableHead><R>Wartość zapisu</R></TableHead><TableHead>Przyjęto</TableHead><TableHead><R>Przydział</R></TableHead><TableHead><R>Wartość przydz.</R></TableHead></TableRow></TableHeader>
              <TableBody>{ZAPISY.rows.map(r => <TableRow key={r[0]}><TableCell className="max-w-56 truncate text-foreground">{r[0]}</TableCell><TableCell className="tabular-nums">{r[1]}</TableCell><TableCell><R>{r[2]}</R></TableCell><TableCell className="tabular-nums">{r[3]}</TableCell><TableCell><R>{r[4]}</R></TableCell><TableCell><R>{r[5]}</R></TableCell></TableRow>)}</TableBody>
            </Table>
          </InsetCard>
        </RecordLayout>
      </Screen>
    )
  },
}

export const KlientRachunki: StoryObj = {
  name: 'Klient – rachunki i portfel',
  parameters: { docs: { description: { story: 'Rachunek własny rozwija się kliknięciem: skład PLN (obligacje + gotówka + pozostałe = Razem w PLN), kwota EUR i suma. Rachunek reprezentanta osobno, poza sumą portfela.' } } },
  render: function Render() {
    const [tab, setTab] = useState('rachunki')
    const [open, setOpen] = useState(true)
    const a = ACCOUNTS_OWN[0], rep = ACCOUNTS_REP[0]
    const head = <TableHeader><TableRow className="hover:bg-transparent"><TableHead className="w-11" /><TableHead>Rachunek</TableHead><TableHead>Rola</TableHead><TableHead>Status</TableHead><TableHead><R>Papiery</R></TableHead><TableHead><R>Razem</R></TableHead></TableRow></TableHeader>
    return (
      <Screen section="klienci" item="Klienci" head={clientHead}>
        <RecordLayout side={clientSide}>
          {clientHero}
          <RecordTabs tabs={CLIENT_TABS} value={tab} onChange={setTab} />
          <InsetCard icon={<Briefcase />} title="Rachunki własne" count={1} right={<span className="text-xs text-muted-foreground">Liczone do portfela: {PF.total}</span>}>
            <Table>{head}<TableBody>
              <TableRow className="cursor-pointer bg-outline-hover" onClick={() => setOpen(o => !o)} aria-expanded={open}>
                <TableCell><ChevronDown className={`size-4 text-subtle-foreground transition-transform ${open ? '' : '-rotate-90'}`} /></TableCell>
                <TableCell><span className="flex flex-col gap-0.5 py-1"><span className="tabular-nums text-foreground">{a.no}</span><span className="text-xs text-muted-foreground">Zmieniono {a.modified}</span></span></TableCell>
                <TableCell><Badge>{a.role}</Badge></TableCell><TableCell><Badge variant="success" dot>{a.status}</Badge></TableCell>
                <TableCell><R>{a.papers}</R></TableCell><TableCell><R><b className="font-semibold text-foreground">{a.total}</b></R></TableCell>
              </TableRow>
              {open && (
                <TableRow className="bg-outline-hover hover:bg-outline-hover"><TableCell colSpan={6} className="py-3 pr-4 pl-14">
                  <div className="grid grid-cols-[minmax(0,1fr)_200px_240px] divide-x divide-border rounded-[10px] border border-border bg-card">
                    <div className="flex flex-col gap-1 px-4 py-3.5"><span className="text-xs text-muted-foreground">Razem w PLN</span><span className="text-xl leading-7 font-semibold tabular-nums">{a.pln}</span>
                      <CompositionBar parts={[{ label: 'Obligacje', value: a.bonds!, amount: 178700.59, color: 'blue' }, { label: 'Gotówka', value: a.cash, amount: 610.92, color: 'green' }, { label: 'Pozostałe', value: a.other!, amount: 0, color: 'gray' }]} /></div>
                    <div className="flex flex-col gap-1 px-4 py-3.5"><span className="text-xs text-muted-foreground">Razem w EUR</span><span className="text-xl leading-7 font-semibold tabular-nums">{a.eur}</span></div>
                    <div className="flex flex-col gap-1 px-4 py-3.5"><span className="text-xs text-muted-foreground">Razem (PLN+EUR+USD)</span><span className="text-xl leading-7 font-semibold tabular-nums">{a.total}</span><span className="text-xs text-muted-foreground">Stan na dzień {a.asOf}</span></div>
                  </div>
                </TableCell></TableRow>
              )}
            </TableBody></Table>
          </InsetCard>
          <InsetCard icon={<UserCheck />} title="Pełnomocnik lub reprezentant" count={1} right={<span className="text-xs text-muted-foreground">Poza sumą portfela</span>}>
            <Table>{head}<TableBody><TableRow>
              <TableCell><ChevronRight className="size-4 text-subtle-foreground" /></TableCell>
              <TableCell><span className="flex flex-col gap-0.5 py-1"><span className="tabular-nums text-foreground">{rep.no}</span><span className="text-xs text-muted-foreground">Zmieniono {rep.modified}</span></span></TableCell>
              <TableCell><Badge variant="violet">{rep.role}</Badge></TableCell><TableCell><Badge variant="success" dot>{rep.status}</Badge></TableCell>
              <TableCell><R>{rep.papers}</R></TableCell><TableCell><R><span className="text-muted-foreground">{rep.total}</span></R></TableCell>
            </TableRow></TableBody></Table>
          </InsetCard>
          <InsetCard icon={<Repeat />} title="Zlecenia" count={ZLECENIA.total} right={<Button variant="ghost" size="sm">Wszystkie<ArrowRight /></Button>}>
            <Table>
              <TableHeader><TableRow className="hover:bg-transparent"><TableHead>Nazwa</TableHead><TableHead>Kierunek</TableHead><TableHead><R>Liczba</R></TableHead><TableHead><R>Wartość</R></TableHead><TableHead><R>Zrealizowano</R></TableHead><TableHead><R>Wartość zreal.</R></TableHead></TableRow></TableHeader>
              <TableBody>{ZLECENIA.rows.map(r => <TableRow key={r[0]}><TableCell className="text-foreground">{r[0]}</TableCell><TableCell><Badge>{r[1]}</Badge></TableCell><TableCell><R>{r[2]}</R></TableCell><TableCell><R>{r[3]}</R></TableCell><TableCell><R>{r[4]}</R></TableCell><TableCell><R>{r[5]}</R></TableCell></TableRow>)}</TableBody>
            </Table>
          </InsetCard>
          <InsetCard icon={<TrendingUp />} title="Transakcje" count={TRANSAKCJE.total} right={<Button variant="ghost" size="sm">Wszystkie<ArrowRight /></Button>}>
            <Table>
              <TableHeader><TableRow className="hover:bg-transparent"><TableHead>Rozliczenie</TableHead><TableHead>Instrument</TableHead><TableHead>Kierunek</TableHead><TableHead><R>Liczba</R></TableHead><TableHead><R>Wartość nominalna</R></TableHead></TableRow></TableHeader>
              <TableBody>{TRANSAKCJE.rows.map(r => <TableRow key={r[0] + r[1]}><TableCell className="tabular-nums text-muted-foreground">{r[0]}</TableCell><TableCell className="text-foreground">{r[1]}</TableCell><TableCell><Badge variant={r[2] === 'Kupno' ? 'green' : 'red'}>{r[2]}</Badge></TableCell><TableCell><R>{r[3]}</R></TableCell><TableCell><R>{r[4]}</R></TableCell></TableRow>)}</TableBody>
            </Table>
          </InsetCard>
        </RecordLayout>
      </Screen>
    )
  },
}

export const Emitent: StoryObj = {
  name: 'Emitent',
  parameters: { docs: { description: { story: 'Profil emitenta EMITENT ALFA. W rekordzie ERP prawie wszystkie pola są puste, więc na górze komunikat o brakującym adresie do wysyłek, a dane rejestrowe w panelu z „Brak w rekordzie”.' } } },
  render: function Render() {
    const [tab, setTab] = useState('serie')
    return (
      <Screen section="emisje" item="Partnerzy" head={<PageHeader icon={<Briefcase />} title={E.name} meta={`Partnerzy · ${E.pos}`} actions={<><Button variant="ghost"><Clock />Historia zmian</Button><Button variant="outline"><Pencil />Edytuj dane</Button><Button><Plus />Utwórz serię</Button></>} />}>
        <RecordLayout side={<>
          <DetailSection title="Kontakty do wysyłek" count={0}><p className="text-xs text-muted-foreground">Brak adresu e-mail do tabel i wezwań</p><button className="self-start text-xs font-medium text-highlight-foreground">Dodaj kontakt</button></DetailSection>
          <DetailSection title="Dane rejestrowe" rows={E.registry.map(([l, v]) => [l, <Val v={v} />])} />
          <DetailSection title="Adresy" defaultOpen={false} summary="Korespondencyjny i dostawy: brak w rekordzie" />
          <DetailSection title="Więcej informacji" defaultOpen={false} summary="Rodzaj partnera, branża, kampania, ocena: brak w rekordzie" />
          <DetailSection title="Powiązania" defaultOpen={false} summary="Produkty: Obligacja · klienci, restrykcje, zgłoszenia IT: 0" />
        </>}>
          <RecordHeader lead={<RecordTile icon={<Briefcase />} />} title={E.name} tags={<Badge>Import z Sidoma</Badge>}
            meta={[{ icon: <MapPin />, text: 'Miejscowość: brak w rekordzie' }, { icon: <Hash />, text: 'NIP, KRS, LEI: brak w rekordzie' }, { icon: <User />, text: 'Przypisane do: brak' }]}
            sub={`Opis rekordu: „${E.note}” · rekord ${E.pos}`} />
          <InlineAlert action={<Button variant="outline" size="sm"><Plus />Dodaj kontakt</Button>}>Brak adresu e-mail do tabel odsetkowych i wezwań do zapłaty (pole „Adres e-mail”: --Brak--).</InlineAlert>
          <RecordTabs value={tab} onChange={setTab} tabs={[{ id: 'serie', label: 'Serie i emisje', count: 2 }, { id: 'dane', label: 'Dane rejestrowe' }, { id: 'kontakty', label: 'Kontakty do wysyłek', count: 0 }, { id: 'aml', label: 'Weryfikacja AML' }, { id: 'powiazania', label: 'Powiązania' }, { id: 'historia', label: 'Historia' }]} />
          <InsetCard icon={<Layers />} title="Serie" count={E.series.length} right={<Button variant="ghost" size="sm"><Plus />Utwórz serię</Button>}>
            <Table>
              <TableHeader><TableRow className="hover:bg-transparent"><TableHead>Nazwa</TableHead><TableHead className="w-48">Data modyfikacji</TableHead><TableHead className="w-11" /></TableRow></TableHeader>
              <TableBody>{E.series.map(s => <TableRow key={s.name}><TableCell className="font-medium text-highlight-foreground">{s.name}</TableCell><TableCell className="tabular-nums">{s.modified}</TableCell><TableCell><ChevronRight className="size-4 text-subtle-foreground" /></TableCell></TableRow>)}</TableBody>
            </Table>
          </InsetCard>
        </RecordLayout>
      </Screen>
    )
  },
}

export const EmisjaFIZ: StoryObj = {
  name: 'Emisja FIZ',
  parameters: { docs: { description: { story: 'Profil serii certyfikatów FIZ. Liczby emisji w jednym rzędzie (długa kwota w szerszej komórce), warunki z przypisem o korekcie w Sidomie, wyliczenie wartości emisji według wzoru z briefu w panelu.' } } },
  render: function Render() {
    const [tab, setTab] = useState('warunki')
    return (
      <Screen section="emisje" item="Emisje FIZ" head={<PageHeader icon={<Layers />} title={`${F.issuer} seria ${F.series}`} meta={`Emisje FIZ · ${F.pos}`} actions={<><Button variant="ghost"><Clock />Historia zmian</Button><Button variant="outline"><Send />Sprawdź adresatów PN</Button><Button><Plus />Dodaj zapis</Button></>} />}>
        <RecordLayout side={<>
          <DetailSection title="Wyliczenie wartości emisji" rows={[['Liczba certyfikatów', <Val v={null} />], ['× Nominał', '0,00 zł'], ['= Wynik', <span className="text-muted-foreground">brak liczby certyfikatów</span>], ['W rekordzie', F.value]]}>
            <p className="text-xs text-muted-foreground">Wartość emisji FIZ = liczba certyfikatów × nominał.</p>
          </DetailSection>
          <DetailSection title="MiFID II produktu" defaultOpen={false} summary="Horyzont i grupy docelowe: brak w rekordzie" />
          <DetailSection title="Proces wysyłki PN" defaultOpen={false} summary="Numerowanie i automatyczna wysyłka: brak w rekordzie" />
          <DetailSection title="KDPW · seis.reg.001.02" defaultOpen={false} summary="Certyfikaty inwestycyjne na okaziciela · zatwierdzenie prospektu emisji" />
        </>}>
          <RecordHeader lead={<RecordTile icon={<Layers />} tone="violet" />} crumb={<><Briefcase />{F.issuer}<ChevronRight className="text-subtle-foreground" /><span className="text-muted-foreground">Emisje FIZ</span></>}
            title={`Seria ${F.series}`} tags={<Badge variant="violet">Certyfikaty FIZ</Badge>}
            meta={[{ icon: <Hash />, text: `ISIN ${F.isin}` }, { icon: <DollarSign />, text: F.currency }, { icon: <Globe />, text: `Typ oferty: ${F.offer}` }, { icon: <Calendar />, text: `Subskrypcja ${F.subFrom} – ${F.subTo}` }]}
            sub={`Źródło: Sidoma (opis: „import z Sidoma”) · rekord ${F.pos}`} />
          <InsetCard icon={<BarChart2 />} title="Emisja w liczbach">
            <MetricRow wide={232} items={[{ label: 'Wartość emisji', value: F.value }, { label: 'Subskrypcja', value: F.subFrom, sub: `do ${F.subTo}` }, { label: 'Data przydziału', value: '—', sub: 'Brak w rekordzie', muted: true }, { label: 'Zapisy', value: '0', sub: 'Brak wyników' }]} />
          </InsetCard>
          <RecordTabs value={tab} onChange={setTab} tabs={[{ id: 'warunki', label: 'Warunki emisji' }, { id: 'sprzedaz', label: 'Sprzedaż i dokumenty' }, { id: 'mifid', label: 'MiFID produktu' }, { id: 'zapisy', label: 'Zapisy i transakcje', count: 0 }, { id: 'kdpw', label: 'KDPW' }, { id: 'historia', label: 'Zdarzenia i historia' }]} />
          <InsetCard icon={<FileText />} title="Warunki emisji" right={<span className="text-xs text-muted-foreground">Sidoma · tylko odczyt</span>}>
            <FieldList rows={F.terms} />
            <CardNote>Pola z Sidomy są tylko do odczytu. Trwałą korektę wprowadź w Sidomie, a MS DOS pobierze ją z następnym importem.</CardNote>
          </InsetCard>
          <InsetCard icon={<CheckSquare />} title="Zapisy na FIZ" count={0} right={<Button variant="ghost" size="sm"><Plus />Dodaj zapis</Button>}>
            <Table>
              <TableHeader><TableRow className="hover:bg-transparent"><TableHead>Nazwa</TableHead><TableHead>Numer PN</TableHead><TableHead><R>Wartość certyfikatów</R></TableHead><TableHead><R>Wartość blokady</R></TableHead><TableHead>Zapis skuteczny?</TableHead></TableRow></TableHeader>
              <TableBody><TableRow className="hover:bg-transparent"><TableCell colSpan={5} className="py-5 text-center font-semibold text-foreground">Brak zapisów na tę serię</TableCell></TableRow></TableBody>
            </Table>
          </InsetCard>
        </RecordLayout>
      </Screen>
    )
  },
}
