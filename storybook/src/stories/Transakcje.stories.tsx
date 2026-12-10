import type { Meta, StoryObj } from '@storybook/react'
import {
  ArrowDown, ArrowDownLeft, ArrowUpRight, Calendar, ChevronDown, ChevronLeft, ChevronRight, Clock, Columns3, DollarSign, Download,
  FileText, Filter, GitMerge, Globe, Hash, Pencil, Plus, Repeat, SlidersHorizontal, Trash2, TrendingUp, Upload, User, X, Zap,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ContentCard, PageHeader, RowActions } from '@/components/patterns'
import { cn } from '@/lib/utils'
// te same dane co w prototypie (src/data/transactions.ts), żeby ekran nie rozjechał się z prototypem
import { fmtDate, fmtMoney, page, type Tx } from '../../../src/data/transactions'

/* Główny ekran Transakcji (prototyp: #/transakcje) na komponentach shadcn i tokenach MS DOS.
   Wzór głównej tabeli modułu: nagłówek 52 px, pasek filtrów, tabela na całą szerokość karty, stopka z paginacją.
   Przykład kompozycji: dane są stałe, bez logiki. Powłoka aplikacji (szyna, panel) jest pominięta. */
const meta: Meta = {
  title: 'Ekrany/Transakcje',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
  decorators: [Story => <div className="min-h-screen bg-background p-2"><Story /></div>],
}
export default meta

const ROWS = page(0)
const Head = ({ children }: { children: React.ReactNode }) => <span className="flex items-center gap-1.5 [&>svg]:size-3.5 [&>svg]:text-subtle-foreground">{children}</span>
const MARKET = { 'WSE Cat': 'blue', 'Catalyst': 'amber', 'OTC': 'violet' } as const

const Direction = ({ dir }: { dir: Tx['dir'] }) => dir === 'Kupno'
  ? <Badge variant="green"><ArrowDownLeft className="text-tag-green-accent" />Kupno</Badge>
  : <Badge variant="red"><ArrowUpRight className="text-tag-red-accent" />Sprzedaż</Badge>

/* Pigułka filtra „Etykieta | Wartość ⌄” (w prototypie FilterPill z menu) */
function Pill({ label, value, on }: { label: string; value: string; on?: boolean }) {
  return (
    <button className={cn('inline-flex h-7 items-stretch overflow-hidden rounded-lg border text-[13px] font-medium',
      on ? 'border-highlight-border bg-highlight-muted text-highlight-foreground' : 'border-border bg-card text-foreground')}>
      <span className={cn('flex items-center border-r px-2.5', on ? 'border-highlight-border' : 'border-border text-tertiary-foreground')}>{label}</span>
      <span className="flex items-center gap-1 px-2">{value}<ChevronDown className="size-3.5 opacity-70" /></span>
    </button>
  )
}

function FilterBar({ filtered }: { filtered?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-border py-2.5 pr-3 pl-5" role="toolbar" aria-label="Filtry">
      <button className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-highlight-border bg-highlight-muted pr-2 pl-2.5 text-[13px] font-medium text-highlight-foreground">
        Tylko moje elementy<X className="size-3.5 opacity-80" /></button>
      <span className="mx-1 h-4 w-px bg-border" />
      <Pill label="Rynek" value={filtered ? 'OTC' : 'Dowolny'} on={filtered} />
      <Pill label="Kierunek" value={filtered ? 'Sprzedaż' : 'Dowolny'} on={filtered} />
      <Button variant="ghost" size="sm"><Zap />Szybki filtr</Button>
      <Button variant="ghost" size="sm"><SlidersHorizontal />Zaawansowany filtr</Button>
      {filtered && <Button variant="ghost" size="sm"><X />Wyczyść</Button>}
      <span className="grow" />
      <Button variant="ghost" size="sm"><Columns3 />Wybierz kolumny</Button>
    </div>
  )
}

function TxTable({ rows, selected = [], menuAt }: { rows: Tx[]; selected?: number[]; menuAt?: number }) {
  const all = rows.length > 0 && selected.length === rows.length
  return (
    <Table>
      <TableHeader><TableRow className="hover:bg-transparent">
        <TableHead className="w-11 pl-5"><Checkbox aria-label="Zaznacz wszystkie na stronie" checked={all ? true : selected.length ? 'indeterminate' : false} /></TableHead>
        <TableHead><Head><User />Klient</Head></TableHead>
        <TableHead><Head><Hash />Instrument (ISIN)</Head></TableHead>
        <TableHead><Head><Repeat />Kierunek</Head></TableHead>
        <TableHead><Head><Globe />Rynek</Head></TableHead>
        <TableHead className="text-right"><span className="inline-flex"><Head><DollarSign />Wartość nominalna</Head></span></TableHead>
        <TableHead className="text-right"><span className="inline-flex items-center gap-1 text-foreground"><Head><Calendar />Data rozliczenia</Head><ArrowDown className="size-3" /></span></TableHead>
        <TableHead><Head><FileText />ID transakcji</Head></TableHead>
        <TableHead className="text-right"><span className="inline-flex"><Head><Clock />Utworzono</Head></span></TableHead>
        <TableHead className="w-11"><span className="sr-only">Akcje</span></TableHead>
      </TableRow></TableHeader>
      <TableBody>
        {rows.map((t, i) => (
          <TableRow key={t.id} className="group" data-state={selected.includes(i) ? 'selected' : undefined}>
            <TableCell className="pl-5"><Checkbox aria-label={`Zaznacz ${t.id}`} checked={selected.includes(i)} /></TableCell>
            <TableCell className="text-foreground">{t.client}</TableCell>
            <TableCell className="font-mono text-xs">{t.isin}</TableCell>
            <TableCell><Direction dir={t.dir} /></TableCell>
            <TableCell><Badge variant={MARKET[t.market]} dot>{t.market}</Badge></TableCell>
            <TableCell className="text-right tabular-nums">{fmtMoney(t.nominal)} <span className="text-muted-foreground">PLN</span></TableCell>
            <TableCell className="text-right tabular-nums">{fmtDate(t.settle)}</TableCell>
            <TableCell className="font-mono text-xs text-muted-foreground">{t.id}</TableCell>
            <TableCell className="text-right tabular-nums text-tertiary-foreground">{fmtDate(t.created)}</TableCell>
            <TableCell className="px-2"><RowActions label={`${t.client}, ${t.id}`} defaultOpen={menuAt === i} /></TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

function Pager({ text }: { text: string }) {
  const pg = 'inline-flex h-7 min-w-7 items-center justify-center rounded-lg px-1.5 text-xs tabular-nums text-tertiary-foreground'
  return (
    <footer className="flex h-11 items-center gap-3 border-t border-border pr-3 pl-5 text-xs text-tertiary-foreground">
      <span className="tabular-nums">{text}</span>
      <span className="grow" />
      <nav className="flex items-center gap-0.5" aria-label="Strony">
        <Button variant="ghost" size="icon" className="size-7" disabled aria-label="Poprzednia strona"><ChevronLeft /></Button>
        <span className={cn(pg, 'bg-accent-active text-foreground')} aria-current="page">1</span><span className={pg}>2</span><span className={pg}>3</span>
        <span className="px-1 text-subtle-foreground">…</span><span className={pg}>6 730</span>
        <Button variant="ghost" size="icon" className="size-7" aria-label="Następna strona"><ChevronRight /></Button>
      </nav>
    </footer>
  )
}

function Screen({ rows = ROWS, total = '134 588', selected, filtered, footer = '1–20 z 134 588', menuAt }: { rows?: Tx[]; total?: string; selected?: number[]; filtered?: boolean; footer?: string; menuAt?: number }) {
  return (
    <ContentCard className="relative flex min-h-[calc(100vh-16px)] flex-col">
      <PageHeader icon={<TrendingUp />} title="Transakcje" meta={`${total} rekordów`}
        actions={<><Button variant="outline"><Upload />Importuj</Button><Button><Plus />Utwórz</Button></>} />
      <FilterBar filtered={filtered} />
      <div className="flex-1 overflow-x-auto">
        <TxTable rows={rows} selected={selected} menuAt={menuAt} />
        {rows.length === 0 && (
          <div className="flex flex-col items-center gap-1 px-6 py-14 text-center">
            <span className="mb-2 grid size-10 place-items-center rounded-xl bg-secondary text-tertiary-foreground"><Filter className="size-[18px]" /></span>
            <b className="font-semibold">Żadna transakcja nie pasuje do filtrów</b>
            <span className="text-muted-foreground">Usuń któryś filtr albo przejdź na inną stronę.</span>
            <Button variant="outline" className="mt-3">Wyczyść filtry</Button>
          </div>
        )}
      </div>
      {selected && selected.length > 0 && <BulkBar count={selected.length} />}
      <Pager text={footer} />
    </ContentCard>
  )
}

/* Pływający pasek akcji masowych nad stopką (w prototypie znika po Esc) */
function BulkBar({ count }: { count: number }) {
  const a = 'inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-medium text-primary-foreground hover:bg-primary-accent [&>svg]:size-3.5'
  return (
    <div className="fixed bottom-16 left-1/2 z-10 flex -translate-x-1/2 items-center gap-0.5 rounded-xl bg-primary p-1 shadow-lg" role="toolbar" aria-label="Akcje na zaznaczonych">
      <span className="px-2.5 text-[13px] text-primary-muted-foreground"><b className="font-semibold text-primary-foreground tabular-nums">{count}</b> zaznaczone</span>
      <button className={a} aria-label="Odznacz wszystkie (Esc)"><X /></button>
      <span className="mx-1 h-4 w-px bg-primary-border" />
      <button className={a}><Pencil />Masowa aktualizacja</button>
      <button className={a}><GitMerge />Połącz duplikaty</button>
      <button className={a}><Download />Eksportuj</button>
      <span className="mx-1 h-4 w-px bg-primary-border" />
      <button className={cn(a, 'text-destructive-inverse')}><Trash2 />Usuń</button>
    </div>
  )
}

export const Lista: StoryObj = {
  name: 'Lista transakcji',
  parameters: { docs: { description: { story: 'Domyślny widok: „Tylko moje elementy”, sortowanie po dacie rozliczenia malejąco, 20 wierszy na stronę.' } } },
  render: () => <Screen />,
}

export const MenuWiersza: StoryObj = {
  name: 'Menu akcji wiersza',
  parameters: { docs: { description: { story: '`⋯` na końcu każdego wiersza, zawsze widoczne: Podgląd, Edytuj, Usuń. Wzorzec: Wzorce → Akcje wiersza.' } } },
  render: () => <Screen menuAt={2} />,
}

export const Zaznaczenie: StoryObj = {
  name: 'Zaznaczone wiersze',
  parameters: { docs: { description: { story: 'Zaznaczone wiersze mają tło `highlight-muted`, a nad stopką pojawia się ciemny pasek akcji masowych.' } } },
  render: () => <Screen selected={[1, 2, 4]} />,
}

export const Filtry: StoryObj = {
  name: 'Aktywne filtry',
  render: () => {
    const rows = ROWS.filter(t => t.market === 'OTC' && t.dir === 'Sprzedaż')
    return <Screen rows={rows} filtered total="6 729" footer={`1–${rows.length} z 6 729`} />
  },
}

export const Pusto: StoryObj = {
  name: 'Brak wyników',
  render: () => <Screen rows={[]} filtered total="0" footer="0 z 0" />,
}

export const Telefon: StoryObj = {
  name: 'Telefon (lista)',
  parameters: { docs: { description: { story: 'Poniżej 640 px tabela zamienia się w listę dwuwierszową: klient i kwota, pod spodem ISIN, data i plakietki.' } } },
  render: () => (
    <div className="mx-auto w-[375px] overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex h-[52px] items-center gap-2.5 border-b border-border px-4">
        <TrendingUp className="size-4 text-subtle-foreground" /><b className="text-sm font-semibold">Transakcje</b>
        <span className="h-4 w-px bg-border" /><span className="truncate text-muted-foreground">134 588 rekordów</span>
      </div>
      <ul aria-label="Transakcje">
        {ROWS.slice(0, 10).map(t => (
          <li key={t.id} className="flex flex-col gap-1 border-b border-border px-4 py-3 last:border-b-0">
            <div className="flex items-center gap-3"><span className="min-w-0 flex-1 truncate font-medium text-foreground">{t.client}</span>
              <span className="tabular-nums">{fmtMoney(t.nominal)} <span className="text-muted-foreground">PLN</span></span></div>
            <div className="flex items-center gap-3"><span className="min-w-0 flex-1 truncate text-xs text-muted-foreground tabular-nums">{t.isin} · {fmtDate(t.settle)}</span>
              <span className="flex gap-1.5"><Direction dir={t.dir} /><Badge variant={MARKET[t.market]} dot>{t.market}</Badge></span></div>
          </li>
        ))}
      </ul>
    </div>
  ),
}
