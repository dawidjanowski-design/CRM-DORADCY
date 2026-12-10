import type { Meta, StoryObj } from '@storybook/react'
import { ArrowDownLeft, ArrowUpRight, ChevronRight, Download, Plus, Search, Trash2, Upload, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

/* ---------- Button ---------- */
export default { title: 'Komponenty' } satisfies Meta

export const Przycisk: StoryObj<typeof Button> = {
  name: 'Button',
  render: args => <Button {...args}><Plus />Utwórz</Button>,
  args: { variant: 'default', size: 'default', disabled: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'] },
    size: { control: 'inline-radio', options: ['sm', 'default', 'lg'] },
  },
  parameters: { docs: { description: { story: 'Główny przycisk jest czarny (`primary`), niebieski to tylko stan zaznaczenia. `destructive` to biały przycisk z czerwonym tekstem: biały tekst na czerwonym nie spełnia AA.' } } },
}

export const PrzyciskWarianty: StoryObj = {
  name: 'Button: warianty',
  render: () => (
    <div className="flex flex-col gap-4">
      {(['sm', 'default', 'lg'] as const).map(size => (
        <div key={size} className="flex flex-wrap items-center gap-2">
          <Button size={size}><Plus />Utwórz</Button>
          <Button size={size} variant="outline"><Upload />Importuj</Button>
          <Button size={size} variant="secondary">Anuluj</Button>
          <Button size={size} variant="ghost">Wyczyść</Button>
          <Button size={size} variant="destructive"><Trash2 />Usuń</Button>
          <Button size={size} variant="link">Zobacz szczegóły</Button>
          <Button size={size === 'default' ? 'icon' : size === 'sm' ? 'icon-sm' : 'icon-lg'} variant="ghost" aria-label="Zamknij"><X /></Button>
        </div>
      ))}
    </div>
  ),
}

/* ---------- Badge ---------- */
export const Plakietka: StoryObj = {
  name: 'Badge',
  render: () => (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground">Statusy: tło -muted, tekst -muted-foreground</span>
        <div className="flex flex-wrap gap-2">
          <Badge variant="success" dot>Udany</Badge>
          <Badge variant="destructive" dot>Błąd</Badge>
          <Badge variant="warning" dot>3 odrzucone</Badge>
          <Badge variant="info" dot>Zmieniony</Badge>
          <Badge dot>Bez zmian</Badge>
          <Badge variant="outline">Szkic</Badge>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground">Tagi: kierunek i rynek</span>
        <div className="flex flex-wrap gap-2">
          <Badge variant="green"><ArrowDownLeft />Kupno</Badge>
          <Badge variant="red"><ArrowUpRight />Sprzedaż</Badge>
          <Badge variant="blue" dot>WSE Cat</Badge>
          <Badge variant="amber" dot>Catalyst</Badge>
          <Badge variant="violet" dot>OTC</Badge>
        </div>
      </div>
    </div>
  ),
}

/* ---------- Input ---------- */
export const Pole: StoryObj = {
  name: 'Input',
  render: () => (
    <div className="grid max-w-md gap-5">
      <div className="grid gap-1.5"><Label htmlFor="a">ID Optima</Label><Input id="a" placeholder="np. 004218" /></div>
      <div className="grid gap-1.5"><Label htmlFor="b">Kod działu</Label><Input id="b" defaultValue="D-017" aria-invalid aria-describedby="b-err" /><p id="b-err" className="text-xs text-destructive-muted-foreground">Dział D-017 nie istnieje w MS DOS.</p></div>
      <div className="grid gap-1.5"><Label htmlFor="c">E-mail służbowy</Label><Input id="c" disabled defaultValue="m.wilczek@ms-dm.pl" /></div>
      <div className="relative"><Search className="pointer-events-none absolute top-2 left-2.5 size-4 text-subtle-foreground" /><Input className="pl-8" placeholder="Szukaj po ID Optima lub nazwisku" /></div>
    </div>
  ),
}

/* ---------- Checkbox ---------- */
export const Pole_wyboru: StoryObj = {
  name: 'Checkbox',
  render: () => (
    <div className="flex flex-col gap-3">
      <label className="flex items-center gap-2 text-[13px]"><Checkbox /> Tylko z problemami</label>
      <label className="flex items-center gap-2 text-[13px]"><Checkbox defaultChecked /> Zaznaczony</label>
      <label className="flex items-center gap-2 text-[13px] text-disabled-foreground"><Checkbox disabled /> Wyłączony</label>
    </div>
  ),
}

/* ---------- Tabs ---------- */
export const Zakladki: StoryObj = {
  name: 'Tabs',
  render: () => (
    <Tabs defaultValue="ok" className="w-[520px]">
      <TabsList>
        <TabsTrigger value="ok">Zaimportowane <span className="rounded-full bg-badge px-1.5 text-[11px]">1 245</span></TabsTrigger>
        <TabsTrigger value="err">Niezaimportowane <span className="rounded-full bg-badge px-1.5 text-[11px]">3</span></TabsTrigger>
      </TabsList>
      <TabsContent value="ok" className="text-[13px] text-secondary-foreground">Wiersze, które trafiły do MS DOS.</TabsContent>
      <TabsContent value="err" className="text-[13px] text-secondary-foreground">Wiersze odrzucone, z powodem błędu.</TabsContent>
    </Tabs>
  ),
}

/* ---------- Table ---------- */
const TX = [
  { c: 'Jan Kolasa', isin: 'PLBEST000424', dir: 'Sprzedaż', mkt: 'WSE Cat', v: '103,74', d: '12.08.2026' },
  { c: 'Anna Wójcik', isin: 'PLBEST000416', dir: 'Kupno', mkt: 'WSE Cat', v: '1 012,50', d: '12.08.2026', sel: true },
  { c: 'Piotr Nowak', isin: 'PLGHLLT00184', dir: 'Kupno', mkt: 'Catalyst', v: '5 080,00', d: '11.08.2026' },
  { c: 'Tomasz Lewandowski', isin: 'PLKRDOC00092', dir: 'Sprzedaż', mkt: 'OTC', v: '2 015,30', d: '10.08.2026' },
]
const mktVariant = (m: string) => (m === 'OTC' ? 'violet' : m === 'Catalyst' ? 'amber' : 'blue') as 'violet' | 'amber' | 'blue'

export const Tabela: StoryObj = {
  name: 'Table',
  parameters: { docs: { description: { story: 'Tabela zawsze w karcie inset: szare tło `muted` (promień 14) i biała karta w środku (promień 10). Wiersz zaznaczony: `highlight-muted`, hover: `outline-hover`.' } } },
  render: () => (
    <div className="max-w-4xl rounded-[14px] bg-muted p-1">
      <div className="flex h-9 items-center gap-2 px-3 text-[13px] font-semibold">Transakcje<span className="rounded-full bg-badge px-1.5 text-[11px] font-medium text-secondary-foreground">134 588</span></div>
      <div className="overflow-hidden rounded-[10px] border border-border bg-card">
        <Table>
          <TableHeader><TableRow className="hover:bg-transparent">
            <TableHead className="w-10"><Checkbox aria-label="Zaznacz wszystkie" /></TableHead><TableHead>Klient</TableHead><TableHead>Instrument (ISIN)</TableHead><TableHead>Kierunek</TableHead><TableHead>Rynek</TableHead><TableHead className="text-right">Wartość nominalna</TableHead><TableHead>Data rozliczenia</TableHead>
          </TableRow></TableHeader>
          <TableBody>
            {TX.map(t => (
              <TableRow key={t.c} data-state={t.sel ? 'selected' : undefined}>
                <TableCell><Checkbox defaultChecked={t.sel} aria-label={`Zaznacz ${t.c}`} /></TableCell>
                <TableCell className="font-medium">{t.c}</TableCell>
                <TableCell className="font-mono text-xs text-secondary-foreground">{t.isin}</TableCell>
                <TableCell>{t.dir === 'Kupno' ? <Badge variant="green"><ArrowDownLeft />Kupno</Badge> : <Badge variant="red"><ArrowUpRight />Sprzedaż</Badge>}</TableCell>
                <TableCell><Badge variant={mktVariant(t.mkt)} dot>{t.mkt}</Badge></TableCell>
                <TableCell className="text-right tabular-nums">{t.v} <span className="text-muted-foreground">PLN</span></TableCell>
                <TableCell className="tabular-nums text-secondary-foreground">{t.d}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  ),
}

/* ---------- Dialog ---------- */
export const Okno: StoryObj = {
  name: 'Dialog',
  render: () => (
    <Dialog>
      <DialogTrigger asChild><Button variant="destructive"><Trash2 />Odbierz dostęp</Button></DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Odebrać dostęp?</DialogTitle>
          <DialogDescription>Marta Wilczek straci dostęp „Odczyt · Raport POK”. Zmiana trafi do dziennika uprawnień.</DialogDescription>
        </DialogHeader>
        <DialogFooter><Button variant="outline">Anuluj</Button><Button>Odbierz dostęp</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

export const OknoFormularz: StoryObj = {
  name: 'Dialog z formularzem',
  parameters: { docs: { description: { story: 'Modal: 20 px odstępu z każdej strony i 20 px między nagłówkiem, treścią a przyciskami. Tytuł 15/600, opis 13/20 w `muted-foreground`. Przyciski po prawej: najpierw outline, na końcu główny.' } } },
  render: () => (
    <Dialog open>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edytuj transakcję</DialogTitle>
          <DialogDescription>Transakcja 622200000000008 · Piotr Nowak. Zmiana trafi do historii zdarzeń.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="grid gap-1.5"><Label htmlFor="d-kw">Wartość nominalna (PLN)</Label><Input id="d-kw" defaultValue="5 080,00" /></div>
          <div className="grid gap-1.5"><Label htmlFor="d-dt">Data rozliczenia</Label><Input id="d-dt" defaultValue="11.08.2026" /></div>
        </div>
        <DialogFooter><Button variant="outline">Anuluj</Button><Button>Zapisz zmiany</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

/* ---------- Sheet (szuflada) ---------- */
export const Szuflada: StoryObj = {
  name: 'Sheet',
  render: () => (
    <Sheet>
      <SheetTrigger asChild><Button variant="outline">Szczegóły wiersza<ChevronRight /></Button></SheetTrigger>
      <SheetContent className="m-2 h-[calc(100%-16px)] rounded-2xl sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Michał Sobczak</SheetTitle>
          <SheetDescription>ID Optima 003870 · wiersz 412 w pliku</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-3 px-4 text-[13px]">
          <Badge variant="info" dot>Zmieniony</Badge>
          <div className="rounded-[14px] bg-muted p-1">
            <div className="flex h-9 items-center px-3 font-semibold">Co się zmieniło</div>
            <div className="rounded-[10px] border border-border bg-card px-3 py-2.5">
              <div className="text-xs text-muted-foreground">Stanowisko</div>
              <div className="mt-1 flex items-center gap-1.5"><s className="text-muted-foreground">Doradca klienta</s>→<b className="text-highlight-foreground">Starszy doradca klienta</b></div>
            </div>
          </div>
          <Button variant="outline" className="w-fit"><Download />Pobierz wiersz (CSV)</Button>
        </div>
      </SheetContent>
    </Sheet>
  ),
}

/* ---------- Tooltip ---------- */
export const Podpowiedz: StoryObj = {
  name: 'Tooltip',
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild><Button variant="ghost" size="icon" aria-label="Pobierz raport"><Download /></Button></TooltipTrigger>
      <TooltipContent>Pobierz raport CSV</TooltipContent>
    </Tooltip>
  ),
}
