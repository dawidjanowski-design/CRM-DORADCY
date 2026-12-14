import type { Meta, StoryObj } from '@storybook/react'
import { AlertCircle, ArrowLeft, Download, Inbox, Lock, Plus, RefreshCw, Trash2, Upload, Users } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { BulkActions, ContentCard, EmptyState, FilterPill, InsetCard, KeyValueList, PageBody, PageHeader, PersonAvatar, RowActions, StatTiles } from '@/components/patterns'
import { useState } from 'react'
import { BarChart2, Briefcase, Calendar, ChevronRight, Columns3, FileText, Globe, Hash, Layers, Mail, MapPin, Phone, Repeat, User, X, Zap } from 'lucide-react'
import { CardNote, CompositionBar, DetailSection, FieldList, InlineAlert, MetricRow, RecordHeader, RecordTabs, RecordTile, Val } from '@/components/record'

/* Wzorce: kawałki, które wracają na każdym ekranie MS DOS. Kod w src/components/patterns.tsx. */
const meta: Meta = { title: 'Wzorce', parameters: { layout: 'padded' } }
export default meta

export const NaglowekStrony: StoryObj = {
  name: 'Nagłówek strony',
  parameters: { docs: { description: { story: '52 px, ikona modułu, tytuł (albo okruszki na podstronie), meta oddzielona kreską, akcje po prawej: najpierw outline, na końcu jeden główny.' } } },
  render: () => (
    <div className="flex max-w-4xl flex-col gap-4">
      <ContentCard><PageHeader icon={<Users />} title="Klienci" meta="134 588 rekordów" actions={<><Button variant="outline"><Upload />Importuj</Button><Button><Plus />Utwórz</Button></>} /></ContentCard>
      <ContentCard><PageHeader icon={<ArrowLeft />} crumbs={['Import z HR']} title="8 grudnia 2026" meta="Wtorek, 02:00 · trwał 1 min 42 s" actions={<Button variant="outline"><Download />Pobierz wiersze (CSV)</Button>} /></ContentCard>
    </div>
  ),
}

export const KartaInset: StoryObj = {
  name: 'Karta inset z tabelą',
  parameters: { docs: { description: { story: 'Każda tabela i lista siedzi w karcie inset: szara ramka `bg-muted` (promień 14, 4 px), tytuł 36 px z licznikiem, białe wnętrze `bg-card` (promień 10).' } } },
  render: () => (
    <div className="max-w-3xl">
      <InsetCard icon={<Users />} title="Ostatnia aktywność moich klientów" count={8} right={<Button variant="ghost" size="sm">Zobacz wszystkie</Button>}>
        <Table>
          <TableHeader><TableRow className="hover:bg-transparent"><TableHead>Klient</TableHead><TableHead>Zdarzenie</TableHead><TableHead className="w-40">Typ</TableHead></TableRow></TableHeader>
          <TableBody>
            <TableRow><TableCell><span className="flex items-center gap-2"><PersonAvatar initials="AW" tone={2} /><b className="font-semibold">Anna Wójcik</b></span></TableCell><TableCell className="text-secondary-foreground">Obligacje BEST S.A. seria R2 · 50 000 PLN</TableCell><TableCell><Badge variant="violet" dot>Zapis na emisję</Badge></TableCell></TableRow>
            <TableRow><TableCell><span className="flex items-center gap-2"><PersonAvatar initials="PN" tone={3} /><b className="font-semibold">Piotr Nowak</b></span></TableCell><TableCell className="text-secondary-foreground">Ankieta MiFID: aktualizacja profilu</TableCell><TableCell><Badge variant="blue" dot>Nowy formularz</Badge></TableCell></TableRow>
            <TableRow><TableCell><span className="flex items-center gap-2"><PersonAvatar initials="JK" tone={1} /><b className="font-semibold">Jan Kolasa</b></span></TableCell><TableCell className="text-secondary-foreground">Ghelamco Invest GN22 · 120 z 150 obligacji</TableCell><TableCell><Badge variant="green" dot>Przydział papierów</Badge></TableCell></TableRow>
          </TableBody>
        </Table>
      </InsetCard>
    </div>
  ),
}

export const Kafelki: StoryObj = {
  name: 'Kafelki z liczbami',
  render: () => (
    <div className="max-w-4xl">
      <InsetCard title="Podsumowanie">
        <StatTiles items={[{ label: 'Wierszy w pliku', value: '1 248' }, { label: 'Dodani', value: '6' }, { label: 'Zmienieni', value: '14' }, { label: 'Usunięci', value: '2' }, { label: 'Odrzuceni', value: '3', tone: 'destructive' }]} />
      </InsetCard>
    </div>
  ),
}

export const Komunikaty: StoryObj = {
  name: 'Komunikaty',
  parameters: { docs: { description: { story: 'Tło statusu `-muted`, tekst `-muted-foreground`. Akcja po prawej jako przycisk outline. Bez kolorowych pasków z lewej.' } } },
  render: () => (
    <div className="flex max-w-3xl flex-col gap-3">
      <Alert variant="info"><Lock /><AlertTitle>Widzisz ograniczony zakres danych</AlertTitle><AlertDescription>Dane osobowe widzą tylko role Kadry i Administrator CBU.</AlertDescription></Alert>
      <Alert variant="warning"><AlertCircle /><AlertTitle>3 wiersze nie trafiły do MS DOS</AlertTitle><AlertDescription>Popraw dane w Optimie. Zostaną pobrane w następnym imporcie.</AlertDescription></Alert>
      <Alert variant="destructive"><AlertCircle /><AlertTitle>Import nie został wykonany</AlertTitle><AlertDescription>Plik eksportu z Optimy nie dotarł do 02:15.</AlertDescription></Alert>
      <Alert><Inbox /><AlertTitle>Sesja wygasła</AlertTitle><AlertDescription>Zaloguj się ponownie, a wrócisz do pracy.</AlertDescription></Alert>
    </div>
  ),
}

export const PustyStan: StoryObj = {
  name: 'Pusty stan i błąd',
  render: () => (
    <div className="grid max-w-3xl grid-cols-2 gap-4">
      <InsetCard title="Moje zgłoszenia"><EmptyState icon={<Inbox />} title="Brak nowych zgłoszeń" hint="Nowe formularze, zapisy i przydziały pojawią się tutaj." /></InsetCard>
      <InsetCard title="Ostatnia aktywność"><EmptyState icon={<AlertCircle />} title="Nie udało się pobrać aktywności" hint="Sprawdź połączenie i spróbuj jeszcze raz." action={<Button variant="outline"><RefreshCw />Spróbuj ponownie</Button>} /></InsetCard>
    </div>
  ),
}

export const Strona: StoryObj = {
  name: 'Układ strony',
  parameters: { layout: 'fullscreen', docs: { description: { story: 'Tło aplikacji `bg-background`, karta treści z marginesem 8 px, w środku nagłówek strony i treść z odstępem 20 / 16 px.' } } },
  render: () => (
    <div className="min-h-[420px] bg-background p-2">
      <ContentCard>
        <PageHeader icon={<Users />} title="Pulpit" meta="Zaktualizowano 12:35" actions={<Button variant="outline"><RefreshCw />Odśwież</Button>} />
        <PageBody>
          <InsetCard title="Moje otwarte zadania" count={4}><EmptyState icon={<Inbox />} title="Wszystko zrobione" hint="Nowe zadania pojawią się tutaj." /></InsetCard>
        </PageBody>
      </ContentCard>
    </div>
  ),
}

const ACT_ROWS = [
  { name: 'Jan Kolasa', id: '622200000000010', amount: '103,74 PLN' },
  { name: 'Anna Wójcik', id: '622200000000009', amount: '1 012,50 PLN' },
  { name: 'Piotr Nowak', id: '622200000000008', amount: '5 080,00 PLN' },
  { name: 'Maria Zielińska', id: '622200000000007', amount: '10 374,00 PLN' },
]

export const AkcjeWiersza: StoryObj = {
  name: 'Akcje wiersza (⋯)',
  parameters: { docs: { description: { story: [
    'Ostatnia kolumna tabeli (44 px) z przyciskiem `⋯`. Przycisk jest widoczny zawsze, w każdym wierszu; po najechaniu na wiersz ikona ciemnieje.',
    'Menu: **Podgląd** (też Enter na wierszu albo klik w wiersz), **Edytuj**, separator, **Usuń** (też klawisz Delete) – zawsze z potwierdzeniem i z „Cofnij” w powiadomieniu. Prawy klik na wierszu otwiera to samo menu.',
    'Wiersz tabeli dostaje klasę `group`, a w ostatniej komórce `<RowActions label=… onView onEdit onDelete />` z `src/components/patterns.tsx`.',
  ].join('\n\n') } } },
  render: () => (
    <div className="max-w-3xl pb-40">
      <InsetCard icon={<Users />} title="Transakcje" count={4}>
        <Table>
          <TableHeader><TableRow className="hover:bg-transparent"><TableHead>Klient</TableHead><TableHead>ID transakcji</TableHead><TableHead className="text-right">Wartość</TableHead><TableHead className="w-11"><span className="sr-only">Akcje</span></TableHead></TableRow></TableHeader>
          <TableBody>
            {ACT_ROWS.map((r, i) => (
              <TableRow key={r.id} className="group">
                <TableCell className="font-semibold">{r.name}</TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">{r.id}</TableCell>
                <TableCell className="text-right tabular-nums">{r.amount}</TableCell>
                <TableCell className="px-2"><RowActions label={`${r.name}, ${r.id}`} defaultOpen={i === 1} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </InsetCard>
    </div>
  ),
}

export const PotwierdzenieUsuniecia: StoryObj = {
  name: 'Potwierdzenie usunięcia',
  parameters: { docs: { description: { story: 'Po „Usuń” z menu wiersza. Modal ma 20 px odstępu z każdej strony i 20 px między treścią a przyciskami. Tytuł 15/600, opis 13 px. Nazwa obiektu w treści, fokus na **Anuluj**, przycisk usuwania biały z czerwonym tekstem. Po usunięciu powiadomienie z akcją „Cofnij”.' } } },
  render: () => (
    <Dialog open>
      <DialogContent showCloseButton={false} className="max-w-[420px]">
        <DialogHeader>
          <DialogTitle>Usunąć transakcję?</DialogTitle>
          <DialogDescription>Transakcja <b className="font-semibold text-foreground tabular-nums">622200000000008</b> klienta Piotr Nowak na 5 080,00 PLN zniknie z listy. Przez chwilę możesz to cofnąć.</DialogDescription>
        </DialogHeader>
        <DialogFooter><Button variant="outline" autoFocus>Anuluj</Button><Button variant="destructive"><Trash2 />Usuń transakcję</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

export const Filtry: StoryObj = {
  name: 'Filtr „Etykieta | Wartość”',
  parameters: { docs: { description: { story: [
    'Pasek filtrów nad tabelą: przełącznik „Tylko moje”, kreska, pigułki filtrów, potem przyciski ghost (Szybki filtr, Zaawansowany filtr), „Wyczyść” gdy coś jest aktywne, a po prawej „Wybierz kolumny”.',
    'Pigułka: lewa część to etykieta, prawa to wartość („Dowolny”, nazwa opcji albo „2 wybrane”). Menu z wyszukiwaniem i licznikami; `multi` zostawia menu otwarte i ma „Wyczyść” na dole. Komponent: `FilterPill` w `patterns.tsx` (Popover + Command).',
  ].join('\n\n') } } },
  render: () => {
    const [rynek, setRynek] = useState<string[]>(['OTC'])
    const [kier, setKier] = useState<string[]>([])
    const [okres, setOkres] = useState<string[]>(['7'])
    return (
      <div className="pb-72">
        <div className="flex max-w-4xl flex-wrap items-center gap-2 rounded-xl bg-card py-2.5 pr-3 pl-5 shadow-[0_0_0_1px_rgba(0,0,0,.06)]">
          <Button variant="outline" size="sm" className="border-highlight-border bg-highlight-muted text-highlight-foreground hover:bg-highlight-muted-hover">Tylko moje elementy<X /></Button>
          <span className="mx-1 h-4 w-px bg-border" />
          <FilterPill label="Rynek" multi value={rynek} onChange={setRynek} defaultOpen
            options={[{ value: 'WSE Cat', label: 'WSE Cat', count: 11 }, { value: 'Catalyst', label: 'Catalyst', count: 5 }, { value: 'OTC', label: 'OTC', count: 4 }]} />
          <FilterPill label="Kierunek" multi value={kier} onChange={setKier} search={false}
            options={[{ value: 'Kupno', label: 'Kupno', count: 12 }, { value: 'Sprzedaż', label: 'Sprzedaż', count: 8 }]} />
          <FilterPill label="Okres" value={okres} onChange={setOkres} search={false}
            options={[{ value: 'dzis', label: 'Dzisiaj' }, { value: '7', label: 'Ostatnie 7 dni' }, { value: '30', label: 'Ostatnie 30 dni' }]} />
          <Button variant="ghost" size="sm"><Zap />Szybki filtr</Button>
          {(rynek.length > 0 || kier.length > 0) && <Button variant="ghost" size="sm" onClick={() => { setRynek([]); setKier([]) }}><X />Wyczyść</Button>}
          <span className="grow" />
          <Button variant="ghost" size="sm"><Columns3 />Wybierz kolumny</Button>
        </div>
      </div>
    )
  },
}

export const PasekMasowy: StoryObj = {
  name: 'Pasek akcji masowych',
  parameters: { docs: { description: { story: 'Pojawia się nad stopką tabeli, gdy zaznaczono choć jeden wiersz; Esc albo „×” odznacza wszystko. Akcje dotyczą zaznaczonych wierszy, „Usuń” zawsze ostatnie, na czerwono i z potwierdzeniem. Komponent: `BulkActions`.' } } },
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <BulkActions count={3} />
      <BulkActions count={1}>
        <button className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-medium text-primary-foreground hover:bg-primary-accent [&>svg]:size-3.5"><Download />Eksportuj</button>
      </BulkActions>
    </div>
  ),
}

export const KluczWartosc: StoryObj = {
  name: 'Lista klucz–wartość',
  parameters: { docs: { description: { story: 'Pola w szufladach szczegółów i podglądach: etykieta 12 px `muted-foreground` (150 px), wartość 13 px `foreground`, wiersze 40 px. Puste wartości jako „—” w `muted-foreground`. Komponent: `KeyValueList`.' } } },
  render: () => (
    <div className="max-w-md">
      <InsetCard icon={<Hash />} title="Szczegóły zdarzenia">
        <KeyValueList items={[
          ['ID zdarzenia', <span className="font-mono text-xs">EV-20261209-0192</span>],
          ['Obiekt', 'Konto · Karolina Mazur'],
          ['Podstawa', 'Wniosek WN-2026-0418'],
          ['Status', <Badge variant="success" dot>Zapisano</Badge>],
          ['Adres IP', <span className="tabular-nums">10.12.4.31</span>],
          ['Uwagi', <span className="text-muted-foreground">—</span>],
        ]} />
      </InsetCard>
      <div className="mt-4">
        <InsetCard icon={<FileText />} title="Transakcja z ikonami etykiet">
          <KeyValueList items={[[<><User />Klient</>, 'Piotr Nowak'], [<><Hash />ISIN</>, <span className="font-mono text-xs">PLGHLLT00184</span>], [<><Repeat />Kierunek</>, 'Kupno'], [<><Globe />Rynek</>, 'Catalyst']]} />
        </InsetCard>
      </div>
    </div>
  ),
}

/* ---------- karta rekordu (klient, emitent, emisja): src/components/record.tsx ---------- */

export const NaglowekRekordu: StoryObj = {
  name: 'Karta rekordu: nagłówek',
  parameters: { docs: { description: { story: 'Awatar 56 px (osoba) albo kafel 56 px (emitent, emisja). Nazwa 20/28 ze stanami, linia kontaktu 13 px z ikonami, podpis źródła 12 px. Na karcie emisji nad nazwą okruszek z emitentem. Komponent: `RecordHeader`.' } } },
  render: () => (
    <div className="flex max-w-3xl flex-col gap-6">
      <RecordHeader lead={<span className="grid size-14 place-items-center rounded-full bg-avatar-3 text-[19px] font-semibold text-avatar-3-foreground">JK</span>} title="Jan Kowalski"
        tags={<><Badge variant="success" dot>Rachunek aktywny</Badge><Badge variant="info" dot>Doradca Sprzedaż MIFID</Badge></>}
        meta={[{ icon: <Phone />, text: '500 000 000' }, { icon: <Mail />, text: 'test@example.com' }, { icon: <User />, text: 'Doradca: Doradca Testowy' }]} />
      <RecordHeader lead={<RecordTile icon={<Briefcase />} />} title="EMITENT ALFA" tags={<Badge>Import z Sidoma</Badge>}
        meta={[{ icon: <MapPin />, text: 'Miejscowość: brak w rekordzie' }, { icon: <Hash />, text: 'NIP, KRS, LEI: brak w rekordzie' }]} sub="Opis rekordu: „import z Sidoma” · rekord 1 z 584" />
      <RecordHeader lead={<RecordTile icon={<Layers />} tone="violet" />} crumb={<><Briefcase />EMITENT GAMMA<ChevronRight className="text-subtle-foreground" /><span className="text-muted-foreground">Emisje FIZ</span></>}
        title="Seria XX0000000001" tags={<Badge variant="violet">Certyfikaty FIZ</Badge>} meta={[{ icon: <Hash />, text: 'ISIN XX0000000001' }, { icon: <Calendar />, text: 'Subskrypcja 05.12.2026 – 05.12.2026' }]} />
    </div>
  ),
}

export const Metryki: StoryObj = {
  name: 'Karta rekordu: metryki',
  parameters: { docs: { description: { story: 'Wszystkie liczby 20/28 semibold, etykieta i podpis 12/16. Komórki równej szerokości; gdy pierwsza kwota jest długa (100 000 000,00 zł), dostaje stałą szerokość (`wide`). Skład kwoty: `CompositionBar` (pasek 6 px + legenda). Puste pole: „—” w `subtle-foreground` i podpis „Brak w rekordzie”.' } } },
  render: () => (
    <div className="flex max-w-3xl flex-col gap-4">
      <InsetCard icon={<BarChart2 />} title="Portfel klienta" right={<span className="text-xs text-muted-foreground">Stan na dzień 09.12.2026 · Sidoma-Rachunki</span>}>
        <MetricRow items={[
          { label: 'Wartość portfela', value: '239 613,23 zł', sub: 'Razem (PLN+EUR+USD)' },
          { label: 'Papiery wartościowe', value: '178 700,59 zł', sub: <CompositionBar parts={[{ label: 'Obligacje', value: '178 700,59 zł', amount: 178700.59, color: 'blue' }, { label: 'Pozostałe', value: '0,00 zł', amount: 0, color: 'gray' }]} /> },
          { label: 'Gotówka', value: '610,92 zł', sub: <span className="mt-1.5 flex flex-col gap-1.5">{(['Środki w drodze', 'Blokady'] as const).map(l => <span key={l} className="flex items-center gap-1.5 text-xs text-tertiary-foreground">{l}<span className="ml-auto"><Val v={null} /></span></span>)}</span> },
        ]} />
        <CardNote>Rachunek 00-00-000002, w którym klient jest reprezentantem, nie wlicza się do sumy portfela.</CardNote>
      </InsetCard>
      <InsetCard icon={<BarChart2 />} title="Emisja w liczbach">
        <MetricRow wide={232} items={[
          { label: 'Wartość emisji', value: '100 000 000,00 zł' }, { label: 'Subskrypcja', value: '05.12.2026', sub: 'do 05.12.2026' },
          { label: 'Data przydziału', value: '—', sub: 'Brak w rekordzie', muted: true }, { label: 'Zapisy', value: '0', sub: 'Brak wyników' },
        ]} />
      </InsetCard>
    </div>
  ),
}

export const ZakladkiRekordu: StoryObj = {
  name: 'Karta rekordu: zakładki',
  parameters: { docs: { description: { story: 'Podkreślenie 2 px w kolorze `foreground`, 40 px wysokości, odstęp 16. Licznik w pigułce. Strzałki ←/→ przełączają zakładkę; w prototypie stan jest w adresie (`?tab=`). Komponent: `RecordTabs`.' } } },
  render: function Render() {
    const [tab, setTab] = useState('przeglad')
    return (
      <div className="max-w-3xl">
        <RecordTabs value={tab} onChange={setTab} tabs={[{ id: 'przeglad', label: 'Przegląd i kontakt' }, { id: 'rachunki', label: 'Rachunki i portfel', count: 2 }, { id: 'dane', label: 'Dane klienta' }, { id: 'mifid', label: 'MiFID i AML' }, { id: 'zgody', label: 'Zgody, dokumenty i historia' }]} />
      </div>
    )
  },
}

export const PanelSzczegolow: StoryObj = {
  name: 'Karta rekordu: panel szczegółów',
  parameters: { docs: { description: { story: 'Panel 320 px po prawej stronie karty rekordu. Na wierzchu to, czego doradca potrzebuje w rozmowie; reszta zwinięta do jednej linii podsumowania. Pola: etykieta 118 px `muted-foreground`, wartość 13 px. Komponent: `DetailSection`.' } } },
  render: () => (
    <div className="w-80 overflow-hidden rounded-xl border border-border bg-card">
      <DetailSection title="Kontakt" rows={[['Preferowany', 'Centrala w imieniu Doradcy'], ['Ostatni kontakt', '20.11.2025, 10:15'], ['Najbliższy', <button className="font-medium text-highlight-foreground">Zaplanuj kontakt</button>]]} />
      <DetailSection title="MiFID II" rows={[['Status', <Badge variant="success" dot>Aktualna</Badge>], ['Ważna do', '30.06.2027'], ['Grupa docelowa', 'Akumulacyjna rozszerzona'], ['Horyzont', 'powyżej 6 lat']]} />
      <DetailSection title="Dane klienta" defaultOpen={false} summary="Osoba fizyczna krajowa · Rezydent · PESEL 00000000000" />
      <DetailSection title="Zgody marketingowe" count={4} defaultOpen={false} summary="Formularz zgód podpisany 31.05.2022" />
      <DetailSection title="Dane rejestrowe" rows={[['Nazwa', 'EMITENT ALFA'], ['NIP', <Val v={null} />], ['KRS', <Val v={null} />]]} />
    </div>
  ),
}

export const KomunikatWTresci: StoryObj = {
  name: 'Karta rekordu: komunikat i pola',
  parameters: { docs: { description: { story: 'Komunikat w głównej kolumnie, gdy w rekordzie brakuje danych potrzebnych do pracy (brief: „agent widzi, którego kontaktu brakuje”). Lista pól: wiersze 44 px, puste pola z ERP jako „Brak w rekordzie”, przypis o korekcie w Sidomie. Komponenty: `InlineAlert`, `FieldList`, `CardNote`.' } } },
  render: () => (
    <div className="flex max-w-3xl flex-col gap-4">
      <InlineAlert action={<Button variant="outline" size="sm"><Plus />Dodaj kontakt</Button>}>Brak adresu e-mail do tabel odsetkowych i wezwań do zapłaty (pole „Adres e-mail”: --Brak--).</InlineAlert>
      <InsetCard icon={<FileText />} title="Warunki emisji" right={<span className="text-xs text-muted-foreground">Sidoma · tylko odczyt</span>}>
        <FieldList rows={[['Produkt', 'EMITENT GAMMA'], ['Wartość nominalna', '0,00'], ['Cena emisyjna', '0,00'], ['Wielkość emisji (liczba certyfikatów)', null], ['Opis', 'import z Sidoma']]} />
        <CardNote>Pola z Sidomy są tylko do odczytu. Trwałą korektę wprowadź w Sidomie, a MS DOS pobierze ją z następnym importem.</CardNote>
      </InsetCard>
    </div>
  ),
}
