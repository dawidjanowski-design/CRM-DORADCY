import type { Meta, StoryObj } from '@storybook/react'
import { AlertCircle, ArrowLeft, Download, Inbox, Lock, Plus, RefreshCw, Upload, Users } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ContentCard, EmptyState, InsetCard, PageBody, PageHeader, PersonAvatar, StatTiles } from '@/components/patterns'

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
