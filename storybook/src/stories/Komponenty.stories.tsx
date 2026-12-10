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
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Toggle } from '@/components/ui/toggle'
import { Kbd, KbdGroup } from '@/components/ui/kbd'
import { Spinner } from '@/components/ui/spinner'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { Toaster } from '@/components/ui/sonner'
import { toast } from 'sonner'
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from '@/components/ui/command'
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/components/ui/input-otp'
import { ArrowRight, Calendar, Clock, Columns3, Hash, LogOut, Settings, SlidersHorizontal, TrendingUp, User, UserCheck, Users } from 'lucide-react'
import { useEffect, useState } from 'react'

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

/* ================= Formularze ================= */
export const Lista_wyboru: StoryObj = {
  name: 'Select',
  parameters: { docs: { description: { story: 'Lista wyboru: 32 px jak Input, chevron `subtle-foreground`, menu z opcjami 32 px. Pusty stan pokazuje podpowiedź w `muted-foreground`.' } } },
  render: () => (
    <div className="flex max-w-sm flex-col gap-4 pb-56">
      <div className="grid gap-1.5"><Label>Rola</Label>
        <Select defaultValue="doradca">
          <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectGroup><SelectLabel>POK</SelectLabel><SelectItem value="asystent">Asystent POK</SelectItem><SelectItem value="doradca">Doradca klienta</SelectItem><SelectItem value="starszy">Starszy doradca klienta</SelectItem></SelectGroup>
            <SelectSeparator />
            <SelectGroup><SelectLabel>Centrala</SelectLabel><SelectItem value="compliance">Compliance</SelectItem><SelectItem value="admin">Administrator CBU</SelectItem></SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-1.5"><Label>Dział</Label>
        <Select><SelectTrigger className="w-full"><SelectValue placeholder="Wybierz dział" /></SelectTrigger>
          <SelectContent><SelectItem value="pok">POK Warszawa</SelectItem><SelectItem value="rynki">Rynki</SelectItem></SelectContent></Select>
      </div>
      <div className="grid gap-1.5"><Label>Mały (filtry, tabele)</Label>
        <Select defaultValue="20"><SelectTrigger size="sm" className="w-28"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="20">20 / strona</SelectItem><SelectItem value="50">50 / strona</SelectItem><SelectItem value="100">100 / strona</SelectItem></SelectContent></Select>
      </div>
    </div>
  ),
}

export const Pole_tekstowe: StoryObj = {
  name: 'Textarea',
  parameters: { docs: { description: { story: 'Pole wieloliniowe: tło `card`, 13/20, rośnie z treścią. Podpowiedź pod polem 12 px `muted-foreground`, błąd w `destructive-muted-foreground`.' } } },
  render: () => (
    <div className="flex max-w-md flex-col gap-5">
      <div className="grid gap-1.5"><Label htmlFor="t1">Uzasadnienie wniosku</Label>
        <Textarea id="t1" placeholder="Np. nowe stanowisko od 1 grudnia, potrzebny dostęp do Transakcji" />
        <p className="text-xs text-muted-foreground">Przełożony zobaczy to w powiadomieniu.</p></div>
      <div className="grid gap-1.5"><Label htmlFor="t2">Opis problemu</Label>
        <Textarea id="t2" aria-invalid defaultValue="nie działa" />
        <p className="text-xs text-destructive-muted-foreground">Opisz problem w co najmniej 20 znakach, żeby IT mogło pomóc.</p></div>
    </div>
  ),
}

export const Kod_SMS: StoryObj = {
  name: 'Kod SMS (OTP)',
  parameters: { docs: { description: { story: 'Kod jednorazowy przy logowaniu: 6 pól 40 × 44, cyfry 20 px. Wklejenie całego kodu wypełnia wszystkie pola, `autoComplete="one-time-code"` podpowiada kod z SMS-a na telefonie.' } } },
  render: () => {
    const [v, setV] = useState('482')
    return (
      <div className="grid max-w-sm gap-1.5">
        <Label>Kod z SMS-a nr 12</Label>
        <InputOTP maxLength={6} value={v} onChange={setV} inputMode="numeric" autoComplete="one-time-code">
          <InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /></InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup><InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} /></InputOTPGroup>
        </InputOTP>
        <p className="text-xs text-muted-foreground">Kod jest ważny 5 minut. Nowy SMS unieważnia poprzedni kod.</p>
      </div>
    )
  },
}

/* ================= Przyciski i oznaczenia ================= */
export const Przelacznik: StoryObj = {
  name: 'Toggle',
  parameters: { docs: { description: { story: 'Przycisk włącz / wyłącz, np. „Tylko z problemami”, „Tylko moje elementy”. Włączony: tło `highlight-muted`, tekst `highlight-foreground`, pierścień `highlight-border`. Ma `aria-pressed`.' } } },
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle variant="outline" size="sm"><SlidersHorizontal />Tylko z problemami</Toggle>
      <Toggle variant="outline" size="sm" defaultPressed><User />Tylko moje elementy</Toggle>
      <Toggle aria-label="Pokaż kolumny"><Columns3 /></Toggle>
      <Toggle defaultPressed aria-label="Pokaż kolumny"><Columns3 /></Toggle>
    </div>
  ),
}

export const Klawisz: StoryObj = {
  name: 'Kbd',
  parameters: { docs: { description: { story: 'Oznaczenie skrótu w wyszukiwarce, menu i podpowiedziach. Pokazuj tylko skróty, które naprawdę działają.' } } },
  render: () => (
    <div className="flex flex-col gap-4 text-[13px] text-tertiary-foreground">
      <div className="flex flex-wrap items-center gap-3"><Kbd>⌘K</Kbd><Kbd>Ctrl K</Kbd><Kbd>Enter</Kbd><Kbd>Esc</Kbd><Kbd>Del</Kbd><Kbd>↵</Kbd><KbdGroup><Kbd>↑</Kbd><Kbd>↓</Kbd></KbdGroup></div>
      <button className="flex h-8 w-80 items-center gap-2 rounded-lg border border-input bg-card px-2.5 text-muted-foreground shadow-xs"><Hash className="hidden" /><span className="flex-1 text-left">Szukaj…</span><Kbd>⌘K</Kbd></button>
      <span className="flex items-center gap-2"><KbdGroup><Kbd>↑</Kbd><Kbd>↓</Kbd></KbdGroup>wybór<Kbd>↵</Kbd>otwórz<Kbd>Esc</Kbd>zamknij</span>
      <span className="inline-flex w-fit items-center gap-2 rounded-xl bg-primary px-3 py-2 text-primary-foreground">Na ciemnym tle<Kbd inverse>Esc</Kbd></span>
    </div>
  ),
}

export const Ladowanie: StoryObj = {
  name: 'Spinner',
  parameters: { docs: { description: { story: 'Ładowanie w przycisku: spinner zamiast ikony, przycisk `disabled`, etykieta mówi co się dzieje. Samodzielny spinner tylko przy krótkich operacjach; przy ładowaniu tabel szkielet wierszy.' } } },
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button disabled><Spinner />Sprawdzamy kod…</Button>
      <Button variant="outline" disabled><Spinner />Eksportuję…</Button>
      <span className="flex items-center gap-2 text-[13px] text-muted-foreground"><Spinner />Przekierowujemy do Microsoft</span>
    </div>
  ),
}

export const Paginacja: StoryObj = {
  name: 'Pagination',
  parameters: { docs: { description: { story: 'Stopka tabeli: zakres po lewej („1–20 z 134 588”), strony po prawej. Bieżąca strona na tle `accent-active`. Zawsze pierwsze trzy, sąsiednie i ostatnia; reszta jako „…”.' } } },
  render: () => (
    <div className="flex h-11 max-w-3xl items-center gap-3 rounded-xl border border-border bg-card pr-3 pl-5 text-xs text-tertiary-foreground">
      <span className="tabular-nums">1–20 z 134 588</span>
      <Pagination className="mx-0 ml-auto w-auto">
        <PaginationContent className="gap-0.5">
          <PaginationItem><PaginationPrevious href="#" aria-disabled className="pointer-events-none opacity-40" /></PaginationItem>
          <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
          <PaginationItem><PaginationLink href="#">2</PaginationLink></PaginationItem>
          <PaginationItem><PaginationLink href="#">3</PaginationLink></PaginationItem>
          <PaginationItem><PaginationEllipsis /></PaginationItem>
          <PaginationItem><PaginationLink href="#">6 730</PaginationLink></PaginationItem>
          <PaginationItem><PaginationNext href="#" /></PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  ),
}

/* ================= Nakładki ================= */
export const Powiadomienie: StoryObj = {
  name: 'Toast',
  parameters: { layout: 'fullscreen', docs: { description: { story: 'Ciemna pigułka na dole ekranu, jedna naraz, znika po 5 s. Po usunięciu zawsze akcja „Cofnij”. `<Toaster />` raz w aplikacji, wywołanie `toast(...)`.' } } },
  render: () => {
    useEffect(() => { const t = setTimeout(() => toast('Usunięto transakcję 622200000000008', { action: { label: 'Cofnij', onClick: () => toast.success('Przywrócono transakcję') }, duration: 600000 }), 50); return () => clearTimeout(t) }, [])
    return (
      <div className="flex min-h-[320px] flex-wrap items-start gap-2 p-6">
        <Button variant="outline" onClick={() => toast('Usunięto transakcję 622200000000008', { action: { label: 'Cofnij', onClick: () => toast.success('Przywrócono transakcję') } })}>Z akcją „Cofnij”</Button>
        <Button variant="outline" onClick={() => toast.success('Zapisano zmiany w profilu')}>Sukces</Button>
        <Button variant="outline" onClick={() => toast.error('Nie udało się wysłać wniosku. Spróbuj ponownie.')}>Błąd</Button>
        <Button variant="outline" onClick={() => toast.loading('Eksportuję 1 248 wierszy…')}>W toku</Button>
        <Toaster />
      </div>
    )
  },
}

export const Menu: StoryObj = {
  name: 'Dropdown menu',
  parameters: { docs: { description: { story: 'Menu z akcjami (menu użytkownika) i menu z checkboxami („Wybierz kolumny”: menu zostaje otwarte po kliknięciu, kolumna Klient zawsze widoczna). Akcje wiersza: Wzorce → Akcje wiersza.' } } },
  render: () => {
    const [cols, setCols] = useState({ isin: true, kierunek: true, rynek: false, utworzono: true })
    const toggle = (k: keyof typeof cols) => setCols(c => ({ ...c, [k]: !c[k] }))
    return (
      <div className="flex gap-6 pb-64">
        <DropdownMenu modal={false} defaultOpen>
          <DropdownMenuTrigger asChild><Button variant="ghost"><span className="grid size-6 place-items-center rounded-full bg-avatar-2 text-[10px] font-semibold text-avatar-2-foreground">MW</span>Marta Wilczek</Button></DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-60">
            <div className="flex items-center gap-2.5 px-2.5 py-2"><span className="grid size-8 place-items-center rounded-full bg-avatar-2 text-xs font-semibold text-avatar-2-foreground">MW</span>
              <div className="min-w-0"><div className="truncate text-[13px] font-semibold text-foreground">Marta Wilczek</div><div className="truncate text-xs text-muted-foreground">Administrator CBU</div></div></div>
            <DropdownMenuSeparator />
            <DropdownMenuItem><User />Mój profil</DropdownMenuItem>
            <DropdownMenuItem><UserCheck />Moje dostępy</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem><LogOut />Wyloguj</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild><Button variant="ghost" size="sm"><Columns3 />Wybierz kolumny</Button></DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">Kolumny tabeli</DropdownMenuLabel>
            <DropdownMenuCheckboxItem checked disabled>Klient<span className="ml-auto text-xs text-muted-foreground">zawsze</span></DropdownMenuCheckboxItem>
            {(['isin', 'kierunek', 'rynek', 'utworzono'] as const).map(k => (
              <DropdownMenuCheckboxItem key={k} checked={cols[k]} onCheckedChange={() => toggle(k)} onSelect={e => e.preventDefault()}>
                {{ isin: 'Instrument (ISIN)', kierunek: 'Kierunek', rynek: 'Rynek', utworzono: 'Utworzono' }[k]}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    )
  },
}

export const Paleta: StoryObj = {
  name: 'Command (⌘K)',
  parameters: { docs: { description: { story: 'Paleta poleceń z paska górnego: ⌘K / Ctrl K. Szuka w modułach, ostatnio otwartych i akcjach. Strzałki wybierają, Enter otwiera, Esc zamyka. W aplikacji w oknie (`CommandDialog`) 620 px.' } } },
  render: () => (
    <Command className="max-w-[620px] shadow-[0_0_0_1px_rgba(0,0,0,.06),0_12px_32px_-8px_rgba(0,0,0,.16)]">
      <CommandInput placeholder="Szukaj modułów, klientów i akcji…" />
      <CommandList className="max-h-[392px] p-1">
        <CommandEmpty>Nic nie znaleziono. Spróbuj innej nazwy albo numeru.</CommandEmpty>
        <CommandGroup heading="Ostatnio otwarte">
          <CommandItem><Clock />Transakcje<span className="text-xs text-muted-foreground">Sprzedaż</span><CommandShortcut>Otwórz ↵</CommandShortcut></CommandItem>
          <CommandItem><Clock />Import z HR<span className="text-xs text-muted-foreground">IT</span></CommandItem>
        </CommandGroup>
        <CommandGroup heading="Moduły">
          <CommandItem><Users />Klienci</CommandItem>
          <CommandItem><TrendingUp />Zapisy na obligacje</CommandItem>
          <CommandItem><Calendar />Kalendarz płatności</CommandItem>
          <CommandItem><Settings />Parametry systemowe</CommandItem>
        </CommandGroup>
        <CommandGroup heading="Akcje">
          <CommandItem><ArrowRight />Utwórz transakcję<CommandShortcut>Wykonaj ↵</CommandShortcut></CommandItem>
          <CommandItem><ArrowRight />Złóż wniosek o dostęp</CommandItem>
        </CommandGroup>
      </CommandList>
      <div className="flex h-10 items-center gap-3.5 border-t border-border px-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><KbdGroup><Kbd>↑</Kbd><Kbd>↓</Kbd></KbdGroup>wybór</span>
        <span className="flex items-center gap-1"><Kbd>↵</Kbd>otwórz</span>
        <span className="flex items-center gap-1"><Kbd>Esc</Kbd>zamknij</span>
      </div>
    </Command>
  ),
}
