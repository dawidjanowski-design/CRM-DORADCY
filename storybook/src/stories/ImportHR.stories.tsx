import type { Meta, StoryObj } from '@storybook/react'
import {
  ArrowLeft, ArrowRight, BarChart2, Calendar, CheckCircle, ChevronRight, Clock, Copy, Download, FileText, Folder, Hash, Info,
  Layers, Lock, Mail, Pencil, Plus, Repeat, Search, SlidersHorizontal, Trash2, Unlock, User, XCircle, AlertCircle, Award,
} from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ContentCard, InsetCard, PageBody, PageHeader, PersonAvatar, StatTiles } from '@/components/patterns'
import { DETAIL, HISTORY, IMPORTED, OP_VARIANT, REJECTED, SUMMARY } from './data/import-hr'

/* Ekrany „Import z HR” przeniesione z Figmy (plik ERP-UI, sekcja „Import z HR”) na komponenty shadcn i tokeny MS DOS.
   Przykład kompozycji: dane są stałe, bez logiki. Powłoka aplikacji (szyna, panel) jest pominięta. */
const meta: Meta = {
  title: 'Ekrany/Import z HR',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
  decorators: [Story => <div className="min-h-screen bg-background p-2"><Story /></div>],
}
export default meta

const Head = ({ children }: { children: React.ReactNode }) => <span className="flex items-center gap-1.5 [&>svg]:size-3.5 [&>svg]:text-subtle-foreground">{children}</span>

/* ---------- części wspólne ---------- */
function Summary({ title = 'Podsumowanie', failed = false, right }: { title?: string; failed?: boolean; right?: React.ReactNode }) {
  return (
    <InsetCard icon={failed ? <BarChart2 /> : title === 'Ostatni import' ? <Clock /> : <BarChart2 />} title={title} right={right}>
      <div className="flex flex-wrap items-center gap-2.5 border-b border-border px-4 py-3.5">
        {failed ? <Badge variant="destructive" dot>Błąd</Badge> : <Badge variant="success" dot>Udany</Badge>}
        <span className="text-sm font-semibold text-foreground">{failed ? 'Czwartek, 3 grudnia 2026, 02:00' : 'Wtorek, 8 grudnia 2026, 02:00'}</span>
        <span className="text-xs text-muted-foreground">{failed ? 'Przerwany po 12 s · oczekiwany plik hr_export_20261203.csv' : 'Trwał 1 min 42 s · plik hr_export_20261208.csv'}</span>
      </div>
      <StatTiles items={failed ? SUMMARY.map(s => ({ label: s.label, value: '–', tone: 'muted' as const })) : SUMMARY} />
    </InsetCard>
  )
}

function DetailHeader({ failed = false, restricted = false }: { failed?: boolean; restricted?: boolean }) {
  return (
    <PageHeader icon={<ArrowLeft />} crumbs={['Import z HR']} title={failed ? '3 grudnia 2026' : '8 grudnia 2026'}
      meta={failed ? 'Czwartek, 02:00 · przerwany po 12 s' : 'Wtorek, 02:00 · trwał 1 min 42 s'}
      actions={failed ? undefined : <Button variant="outline"><Download />Pobierz wiersze (CSV){restricted ? '' : ''}</Button>} />
  )
}

function TabsBar({ active }: { active: 'ok' | 'err' }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <TabsList>
        <TabsTrigger value="ok"><CheckCircle />Zaimportowane <span className="rounded-full bg-badge px-1.5 text-[11px] text-secondary-foreground">1 245</span></TabsTrigger>
        <TabsTrigger value="err"><XCircle />Niezaimportowane <span className="rounded-full bg-badge px-1.5 text-[11px] text-secondary-foreground">3</span></TabsTrigger>
      </TabsList>
      <span className="grow" />
      <div className="relative"><Search className="pointer-events-none absolute top-2 left-2.5 size-4 text-subtle-foreground" /><Input className="w-64 pl-8" placeholder={active === 'ok' ? 'Szukaj po ID Optima lub nazwisku' : 'Szukaj po ID Optima'} /></div>
      {active === 'ok'
        ? <><Button variant="outline"><SlidersHorizontal />Operacja: ze zmianami</Button><Button variant="outline">Dział: wszystkie</Button></>
        : <Button variant="outline"><SlidersHorizontal />Powód: wszystkie</Button>}
    </div>
  )
}

function ImportedTable({ restricted = false, selected }: { restricted?: boolean; selected?: string }) {
  return (
    <InsetCard icon={<User />} title="Wiersze zaimportowane" right={<span className="text-xs text-muted-foreground">Pokazano 1–10 z 22 ze zmianami · 1 223 bez zmian</span>}>
      <Table>
        <TableHeader><TableRow className="hover:bg-transparent">
          <TableHead className="w-28"><Head><Hash />ID Optima</Head></TableHead>
          {restricted
            ? <><TableHead className="w-56"><Head><Layers />Dział</Head></TableHead><TableHead><Head><Pencil />Zmienione pola</Head></TableHead></>
            : <><TableHead><Head><User />Pracownik</Head></TableHead><TableHead><Head><Award />Stanowisko</Head></TableHead><TableHead><Head><Layers />Dział</Head></TableHead><TableHead><Head><Mail />E-mail</Head></TableHead><TableHead><Head><Calendar />Zatrudniony od</Head></TableHead></>}
          <TableHead className="w-32"><Head><Repeat />Operacja</Head></TableHead>
        </TableRow></TableHeader>
        <TableBody>
          {IMPORTED.map(r => (
            <TableRow key={r.id} data-state={selected === r.id ? 'selected' : undefined}>
              <TableCell className="tabular-nums text-secondary-foreground">{r.id}</TableCell>
              {restricted
                ? <><TableCell className="text-secondary-foreground">{r.dept}</TableCell><TableCell className={r.fields === '—' ? 'text-muted-foreground' : 'text-secondary-foreground'}>{r.fields}</TableCell></>
                : <>
                    <TableCell><span className="flex items-center gap-2"><PersonAvatar initials={r.initials} tone={r.tone} /><span className="font-semibold">{r.name}</span></span></TableCell>
                    <TableCell>{r.title}</TableCell>
                    <TableCell className="text-secondary-foreground">{r.dept}</TableCell>
                    <TableCell className="text-secondary-foreground">{r.email}</TableCell>
                    <TableCell className="tabular-nums text-tertiary-foreground">{r.since}</TableCell>
                  </>}
              <TableCell><Badge variant={OP_VARIANT[r.op]} dot={r.op !== 'Bez zmian'}>{r.op}</Badge></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </InsetCard>
  )
}

function RejectedTable() {
  return (
    <InsetCard icon={<XCircle />} title="Wiersze niezaimportowane" right={<span className="text-xs text-muted-foreground">3 z 1 248 wierszy w pliku</span>}>
      <Table>
        <TableHeader><TableRow className="hover:bg-transparent">
          <TableHead className="w-28"><Head><Hash />ID Optima</Head></TableHead><TableHead className="w-32"><Head><FileText />Wiersz w pliku</Head></TableHead>
          <TableHead className="w-48"><Head><User />Imię i nazwisko z pliku</Head></TableHead><TableHead><Head><AlertCircle />Powód błędu</Head></TableHead>
          <TableHead className="w-36"><Head><Folder />Pole w pliku</Head></TableHead><TableHead className="w-36"><Head><Pencil />Wartość w pliku</Head></TableHead>
        </TableRow></TableHeader>
        <TableBody>
          {REJECTED.map(r => (
            <TableRow key={r.id}>
              <TableCell className="tabular-nums text-secondary-foreground">{r.id}</TableCell>
              <TableCell className="tabular-nums text-tertiary-foreground">{r.line}</TableCell>
              <TableCell className="font-semibold">{r.name}</TableCell>
              <TableCell className="py-[13px] whitespace-normal"><div className="font-semibold text-destructive-muted-foreground">{r.reason}</div><div className="mt-0.5 text-xs text-muted-foreground">{r.hint}</div></TableCell>
              <TableCell className="font-mono text-xs text-secondary-foreground">{r.field}</TableCell>
              <TableCell className={r.value === '(puste)' ? 'text-xs text-muted-foreground' : 'font-mono text-xs text-secondary-foreground'}>{r.value}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </InsetCard>
  )
}

function Details({ tab, restricted = false, selected }: { tab: 'ok' | 'err'; restricted?: boolean; selected?: string }) {
  return (
    <ContentCard>
      <DetailHeader restricted={restricted} />
      <PageBody>
        <Summary />
        <Tabs defaultValue={tab} className="gap-4">
          <TabsBar active={tab} />
          {restricted && (
            <Alert variant="info" className="grid-cols-[calc(var(--spacing)*4)_1fr_auto] items-center">
              <Lock />
              <AlertTitle>Widzisz ograniczony zakres danych</AlertTitle>
              <AlertDescription>Imiona i nazwiska, e-maile, stanowiska i daty zatrudnienia widzą tylko role Kadry i Administrator CBU.</AlertDescription>
              <Button variant="outline" className="col-start-3 row-span-2 row-start-1"><Unlock />Poproś o dostęp</Button>
            </Alert>
          )}
          <TabsContent value="ok"><ImportedTable restricted={restricted} selected={selected} /></TabsContent>
          <TabsContent value="err" className="flex flex-col gap-4">
            <Alert variant="warning" className="grid-cols-[calc(var(--spacing)*4)_1fr_auto] items-center">
              <AlertCircle />
              <AlertTitle>3 wiersze nie trafiły do MS DOS</AlertTitle>
              <AlertDescription>Popraw dane w kartotece pracownika w Optimie. Poprawione wiersze zostaną pobrane w następnym imporcie (jutro, 02:00).</AlertDescription>
              <Button variant="outline" className="col-start-3 row-span-2 row-start-1"><Download />Pobierz plik błędów (CSV)</Button>
            </Alert>
            <RejectedTable />
          </TabsContent>
        </Tabs>
      </PageBody>
    </ContentCard>
  )
}

/* ---------- ekrany ---------- */
export const Historia: StoryObj = {
  name: '1. Historia importów',
  render: () => (
    <ContentCard>
      <PageHeader icon={<Download />} title="Import z HR" meta="Optima · codziennie o 02:00" actions={<Button variant="outline"><Download />Pobierz raport CSV</Button>} />
      <PageBody>
        <Summary title="Ostatni import" right={<Button variant="ghost" size="sm">Zobacz szczegóły<ArrowRight /></Button>} />
        <InsetCard icon={<Layers />} title="Historia importów" right={<Button variant="ghost" size="sm"><SlidersHorizontal />Tylko z problemami</Button>}>
          <Table>
            <TableHeader><TableRow className="hover:bg-transparent">
              <TableHead className="w-48"><Head><Calendar />Data wykonania</Head></TableHead><TableHead className="w-28"><Head><CheckCircle />Status</Head></TableHead>
              <TableHead className="w-24"><Head><Plus />Dodani</Head></TableHead><TableHead className="w-28"><Head><Pencil />Zmienieni</Head></TableHead>
              <TableHead className="w-24"><Head><Trash2 />Usunięci</Head></TableHead><TableHead className="w-28"><Head><XCircle />Odrzuceni</Head></TableHead>
              <TableHead className="w-28"><Head><Clock />Czas</Head></TableHead><TableHead><Head><Info />Uwagi</Head></TableHead><TableHead className="w-10" />
            </TableRow></TableHeader>
            <TableBody>
              {HISTORY.map(r => {
                const num = (v: string, bad = false) => <span className={`tabular-nums ${v === '0' || v === '–' ? 'text-muted-foreground' : bad ? 'text-destructive-muted-foreground' : 'text-foreground'}`}>{v}</span>
                return (
                  <TableRow key={r.date} className="cursor-pointer">
                    <TableCell className="font-semibold">{r.date}</TableCell>
                    <TableCell>{r.status === 'Udany' ? <Badge variant="success" dot>Udany</Badge> : <Badge variant="destructive" dot>Błąd</Badge>}</TableCell>
                    <TableCell>{num(r.added)}</TableCell><TableCell>{num(r.changed)}</TableCell><TableCell>{num(r.removed)}</TableCell><TableCell>{num(r.rejected, true)}</TableCell>
                    <TableCell className="tabular-nums text-tertiary-foreground">{r.time}</TableCell>
                    <TableCell className={`text-xs ${r.status === 'Błąd' ? 'text-destructive-muted-foreground' : 'text-warning-muted-foreground'}`}>{r.note}</TableCell>
                    <TableCell><ChevronRight className="size-3.5 text-subtle-foreground" /></TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </InsetCard>
      </PageBody>
    </ContentCard>
  ),
}

export const SzczegolyZaimportowane: StoryObj = { name: '2. Szczegóły: zaimportowane', render: () => <Details tab="ok" /> }
export const SzczegolyNiezaimportowane: StoryObj = { name: '3. Szczegóły: niezaimportowane', render: () => <Details tab="err" /> }

export const SzczegolyWiersza: StoryObj = {
  name: '4. Szczegóły wiersza (szuflada)',
  render: () => (
    <>
      <Details tab="ok" selected="003870" />
      <Sheet defaultOpen modal={false}>
        <SheetContent className="m-2 h-[calc(100%-16px)] gap-0 rounded-2xl p-0 sm:max-w-[460px]">
          <SheetHeader className="flex-row items-center gap-3 border-b border-border px-4 py-3.5">
            <PersonAvatar initials={DETAIL.initials} tone={DETAIL.tone} size="default" />
            <div className="flex flex-col gap-0.5"><SheetTitle className="text-[15px]">{DETAIL.name}</SheetTitle><SheetDescription className="text-xs">{DETAIL.meta}</SheetDescription></div>
          </SheetHeader>
          <div className="flex flex-1 flex-col gap-4 overflow-auto p-4">
            <div className="flex items-center gap-2"><Badge variant="info" dot>Zmieniony</Badge><span className="text-xs text-muted-foreground">w imporcie z 8 grudnia 2026, 02:00</span></div>
            <InsetCard icon={<Repeat />} title="Co się zmieniło">
              {DETAIL.changes.map(([label, was, now], i) => (
                <div key={label} className={`flex flex-col gap-1 px-3 py-2.5 ${i ? 'border-t border-border' : ''}`}>
                  <span className="text-xs text-muted-foreground">{label}</span>
                  <span className="flex items-center gap-1.5 text-[13px]"><s className="text-muted-foreground">{was}</s><ArrowRight className="size-3 text-subtle-foreground" /><b className="font-semibold text-highlight-foreground">{now}</b></span>
                </div>
              ))}
            </InsetCard>
            <InsetCard icon={<FileText />} title="Dane z Optimy">
              <dl className="text-[13px]">
                {[...DETAIL.fields, ['Status w Optimie', '']].map(([k, v], i) => (
                  <div key={k} className={`grid grid-cols-[140px_1fr] items-center gap-3 px-3 py-2.5 ${i ? 'border-t border-border' : ''}`}>
                    <dt className="text-xs text-muted-foreground">{k}</dt><dd className="text-foreground">{v || <Badge variant="success" dot>Aktywny</Badge>}</dd>
                  </div>
                ))}
              </dl>
            </InsetCard>
          </div>
          <SheetFooter className="flex-row items-center border-t border-border px-4 py-3">
            <Button variant="outline"><User />Otwórz kartę osoby w CBU</Button><span className="grow" /><Button variant="ghost"><AlertCircle />Zgłoś błąd w danych</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  ),
}

export const DaneOgraniczone: StoryObj = { name: '5. Dane ograniczone', render: () => <Details tab="ok" restricted /> }

export const ImportNieudany: StoryObj = {
  name: '6. Import nieudany',
  render: () => (
    <ContentCard>
      <DetailHeader failed />
      <PageBody>
        <Summary failed />
        <div className="flex flex-col gap-3 rounded-xl bg-destructive-muted p-4">
          <div className="flex items-center gap-2.5 text-destructive-muted-foreground"><XCircle className="size-[18px]" /><h2 className="text-[15px] font-semibold">Import nie został wykonany</h2></div>
          <p className="text-[13px] leading-5 text-foreground">Do 02:15 w katalogu wymiany nie pojawił się plik eksportu z Optimy. MS DOS próbował 3 razy (02:00, 02:05, 02:10). Żaden pracownik nie został dodany, zmieniony ani usunięty.</p>
          <div className="flex flex-col gap-1 rounded-lg border border-border bg-card px-3 py-2.5">
            <span className="text-[11px] text-muted-foreground">Szczegóły dla IT</span>
            {['ERR_SOURCE_MISSING: brak pliku hr_export_20261203.csv', 'Katalog: \\\\optima-exp\\hr\\out · próby: 3 · ostatnia: 02:10:04', 'ID zadania: imp-20261203-0200'].map(l => <code key={l} className="font-mono text-xs leading-[18px] text-secondary-foreground">{l}</code>)}
          </div>
          <div className="flex gap-2"><Button><Repeat />Ponów import teraz</Button><Button variant="outline"><Copy />Kopiuj szczegóły</Button></div>
        </div>
        <InsetCard icon={<Clock />} title="Aktualne dane w MS DOS">
          <div className="flex items-center gap-2.5 px-4 py-3">
            <Badge variant="success" dot>Udany</Badge>
            <span className="flex-1 text-[13px] text-secondary-foreground">Dane pracowników pochodzą z importu z 2 grudnia 2026, 02:00. Następna próba: jutro, 02:00.</span>
            <Button variant="ghost" size="sm">Zobacz import z 2 grudnia<ArrowRight /></Button>
          </div>
        </InsetCard>
      </PageBody>
    </ContentCard>
  ),
}
