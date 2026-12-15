import type { Meta, StoryObj } from '@storybook/react'
import {
  AlertCircle, ArrowLeft, ArrowRight, Award, BarChart2, Calendar, CheckCircle, ChevronDown, ChevronLeft, ChevronRight, Clock, Copy, Download, FileText, Folder,
  Hash, Info, Layers, Pencil, Plus, Repeat, Search, SlidersHorizontal, User, XCircle, Zap,
} from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ContentCard, InsetCard, PageBody, PageHeader, PersonAvatar, StatTiles } from '@/components/patterns'
import { cn } from '@/lib/utils'
// te same dane co w prototypie (src/data/importHr.ts), żeby Storybook nie rozjechał się z prototypem
import { REJECTED, ROWS, RUNS, type Op, type Run } from '../../../src/data/importHr'

/* Ekrany „Import z HR” (Figma ERP-UI, sekcja „Import z HR”; prototyp: #/import-hr) na komponentach shadcn i tokenach MS DOS.
   Import nie usuwa pracowników i nie zawiera e-maila. IT widzi dane z importu w całości.
   Przykład kompozycji: dane są stałe, bez logiki. Powłoka aplikacji (szyna, panel) jest pominięta. */
const meta: Meta = {
  title: 'Ekrany/Import z HR',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
  decorators: [Story => <div className="min-h-screen bg-background p-2"><Story /></div>],
}
export default meta

const nf = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
const OP_VARIANT: Record<Op, 'success' | 'info' | 'default'> = { 'Dodany': 'success', 'Zmieniony': 'info', 'Bez zmian': 'default' }
const LAST = RUNS[0]                                   // Wt, 8 gru 2026, 02:00
const FAILED = RUNS.find(r => r.status === 'error')!   // Czw, 3 gru 2026
const Head = ({ children, right }: { children: React.ReactNode; right?: boolean }) =>
  <span className={cn('flex items-center gap-1.5 [&>svg]:size-3.5 [&>svg]:text-subtle-foreground', right && 'justify-end')}>{children}</span>

/* ---------- części wspólne ---------- */
function Summary({ run = LAST, title = 'Podsumowanie', right }: { run?: Run; title?: string; right?: React.ReactNode }) {
  const failed = run.status === 'error'
  const tiles = [
    { label: 'Wierszy w pliku', value: nf(run.inFile) }, { label: 'Dodani', value: String(run.added) }, { label: 'Zmienieni', value: String(run.changed) },
    { label: 'Odrzuceni', value: String(run.rejected), tone: run.rejected ? 'destructive' as const : undefined },
  ]
  return (
    <InsetCard icon={title === 'Ostatni import' ? <Clock /> : <BarChart2 />} title={title} right={right}>
      <div className="flex flex-wrap items-center gap-2.5 border-b border-border px-4 py-3.5">
        {failed ? <Badge variant="destructive" dot>Błąd</Badge> : <Badge variant="success" dot>Udany</Badge>}
        <span className="text-sm font-semibold text-foreground">{run.long}, {run.time}</span>
        <span className="text-xs text-muted-foreground">{failed ? `Przerwany po ${run.duration} · oczekiwany plik ${run.file}` : `Trwał ${run.duration} · plik ${run.file}`}</span>
      </div>
      <StatTiles items={failed ? tiles.map(s => ({ label: s.label, value: '–', tone: 'muted' as const })) : tiles} />
    </InsetCard>
  )
}

function DetailHeader({ run = LAST }: { run?: Run }) {
  const failed = run.status === 'error'
  return (
    <PageHeader icon={<ArrowLeft />} crumbs={['Import z HR']} title={run.long.split(', ')[1]}
      meta={`${run.long.split(', ')[0]}, ${run.time} · ${failed ? `przerwany po ${run.duration}` : `trwał ${run.duration}`}`}
      actions={failed ? undefined : <Button variant="outline"><Download />Pobierz wiersze (CSV)</Button>} />
  )
}

function TabsBar({ active }: { active: 'ok' | 'err' }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <TabsList>
        <TabsTrigger value="ok"><CheckCircle />Zaimportowane <span className="rounded-full bg-badge px-1.5 text-[11px] text-secondary-foreground">{nf(LAST.inFile - LAST.rejected)}</span></TabsTrigger>
        <TabsTrigger value="err"><XCircle />Niezaimportowane <span className="rounded-full bg-badge px-1.5 text-[11px] text-secondary-foreground">{LAST.rejected}</span></TabsTrigger>
      </TabsList>
      <span className="grow" />
      <div className="relative"><Search className="pointer-events-none absolute top-2 left-2.5 size-4 text-subtle-foreground" /><Input className="w-64 pl-8" placeholder={active === 'ok' ? 'Szukaj po ID Optima lub nazwisku' : 'Szukaj po ID Optima'} /></div>
      {active === 'ok'
        ? <><Button variant="outline"><SlidersHorizontal />Operacja: ze zmianami</Button><Button variant="outline">Dział: wszystkie</Button></>
        : <Button variant="outline"><SlidersHorizontal />Powód: wszystkie</Button>}
    </div>
  )
}

function ImportedTable({ selected }: { selected?: string }) {
  const changed = LAST.added + LAST.changed
  return (
    <InsetCard icon={<User />} title="Wiersze zaimportowane" right={<span className="text-xs text-muted-foreground">Pokazano 1–{ROWS.length} z {changed} ze zmianami · {nf(LAST.inFile - LAST.rejected - changed)} bez zmian</span>}>
      <Table>
        <TableHeader><TableRow className="hover:bg-transparent">
          <TableHead className="w-28"><Head><Hash />ID Optima</Head></TableHead><TableHead><Head><User />Pracownik</Head></TableHead>
          <TableHead><Head><Award />Stanowisko</Head></TableHead><TableHead><Head><Layers />Dział</Head></TableHead>
          <TableHead><Head><Calendar />Zatrudniony od</Head></TableHead><TableHead className="w-32"><Head><Repeat />Operacja</Head></TableHead>
        </TableRow></TableHeader>
        <TableBody>
          {ROWS.map(r => (
            <TableRow key={r.id} data-state={selected === r.id ? 'selected' : undefined}>
              <TableCell className="tabular-nums text-secondary-foreground">{r.id}</TableCell>
              <TableCell><span className="flex items-center gap-2"><PersonAvatar initials={r.initials} tone={r.color + 1} /><span className="font-semibold">{r.name}</span></span></TableCell>
              <TableCell>{r.title}</TableCell>
              <TableCell className="text-secondary-foreground">{r.dept}</TableCell>
              <TableCell className="tabular-nums text-tertiary-foreground">{r.since}</TableCell>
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
    <InsetCard icon={<XCircle />} title="Wiersze niezaimportowane" right={<span className="text-xs text-muted-foreground">{LAST.rejected} z {nf(LAST.inFile)} wierszy w pliku</span>}>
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
              <TableCell className="tabular-nums text-tertiary-foreground">{nf(r.line)}</TableCell>
              <TableCell className="font-semibold">{r.name}</TableCell>
              <TableCell className="py-[13px] whitespace-normal"><div className="font-semibold text-destructive-muted-foreground">{r.reason}</div><div className="mt-0.5 text-xs text-muted-foreground">{r.hint}</div></TableCell>
              <TableCell className="font-mono text-xs text-secondary-foreground">{r.field}</TableCell>
              <TableCell className={r.value ? 'font-mono text-xs text-secondary-foreground' : 'text-xs text-muted-foreground'}>{r.value || '(puste)'}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </InsetCard>
  )
}

function Details({ tab, selected }: { tab: 'ok' | 'err'; selected?: string }) {
  return (
    <ContentCard>
      <DetailHeader />
      <PageBody>
        <Summary />
        <Tabs defaultValue={tab} className="gap-4">
          <TabsBar active={tab} />
          <TabsContent value="ok"><ImportedTable selected={selected} /></TabsContent>
          <TabsContent value="err" className="flex flex-col gap-4">
            <Alert variant="warning" className="grid-cols-[calc(var(--spacing)*4)_1fr_auto] items-center">
              <AlertCircle />
              <AlertTitle>{LAST.rejected} wiersze nie trafiły do MS DOS</AlertTitle>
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

/* ---------- 1. historia importów ---------- */
const FILE_VARIANT = { info: 'blue', warn: 'amber', violet: 'violet' } as const
const PAGE = 8

function History({ openId = '2026-12-07' }: { openId?: string }) {
  const runs = RUNS.slice(0, PAGE)
  const n = (v: number, r: Run, bad = false) => <span className={cn('tabular-nums', r.status === 'error' || v === 0 ? 'text-muted-foreground' : bad ? 'text-destructive-muted-foreground' : 'text-foreground')}>{r.status === 'error' ? '–' : v}</span>
  return (
    <ContentCard>
      <PageHeader icon={<Download />} title="Import z HR" meta="Optima · codziennie o 02:00"
        actions={<><Button variant="outline"><Download />Pobierz raport CSV</Button><Button><Zap />Uruchom import teraz</Button></>} />
      <PageBody>
        <Summary title="Ostatni import" right={<Button variant="ghost" size="sm">Zobacz szczegóły<ArrowRight /></Button>} />
        <InsetCard icon={<Layers />} title="Historia importów" count={RUNS.length} right={<Button variant="ghost" size="sm"><SlidersHorizontal />Tylko z problemami</Button>}>
          <Table>
            <TableHeader><TableRow className="hover:bg-transparent">
              <TableHead className="w-10" />
              <TableHead><Head><Calendar />Data wykonania</Head></TableHead><TableHead><Head><Zap />Uruchomienie</Head></TableHead>
              <TableHead><Head><CheckCircle />Status</Head></TableHead><TableHead><Head right><FileText />Pliki</Head></TableHead>
              <TableHead><Head right><Plus />Dodani</Head></TableHead><TableHead><Head right><Pencil />Zmienieni</Head></TableHead>
              <TableHead><Head right><XCircle />Odrzuceni</Head></TableHead><TableHead><Head><Clock />Czas</Head></TableHead>
              <TableHead><Head><Info />Uwagi</Head></TableHead><TableHead className="w-10" />
            </TableRow></TableHeader>
            <TableBody>
              {runs.map(r => {
                const files = r.fileList ?? []
                const open = r.id === openId && files.length > 0
                return [
                  <TableRow key={r.id} className={cn('cursor-pointer', open && 'bg-outline-hover')}>
                    <TableCell className="pr-0">{files.length > 0 && (open ? <ChevronDown className="size-4 text-muted-foreground" /> : <ChevronRight className="size-4 text-subtle-foreground" />)}</TableCell>
                    <TableCell className="font-semibold">{r.date}, {r.time}</TableCell>
                    <TableCell className="text-tertiary-foreground"><span className="flex items-center gap-1.5 [&>svg]:size-3.5 [&>svg]:text-subtle-foreground">{r.trigger === 'manual' ? <><User />Ręcznie, {r.by}</> : <><Clock />Automatycznie</>}</span></TableCell>
                    <TableCell><span className="flex items-center gap-2">{r.status === 'ok' ? <Badge variant="success" dot>Udany</Badge> : <Badge variant="destructive" dot>Błąd</Badge>}{r.attempts && r.attempts > 1 && <span className="text-xs text-muted-foreground">{r.attempts} próby</span>}</span></TableCell>
                    <TableCell className="text-right tabular-nums">{r.files}</TableCell>
                    <TableCell className="text-right">{n(r.added, r)}</TableCell><TableCell className="text-right">{n(r.changed, r)}</TableCell><TableCell className="text-right">{n(r.rejected, r, true)}</TableCell>
                    <TableCell className="tabular-nums text-tertiary-foreground">{r.duration}</TableCell>
                    <TableCell className={cn('text-xs', r.status === 'error' ? 'text-destructive-muted-foreground' : r.rejected ? 'text-warning-muted-foreground' : 'text-tertiary-foreground')}>{r.note}</TableCell>
                    <TableCell><ChevronRight className="size-3.5 text-subtle-foreground" /></TableCell>
                  </TableRow>,
                  open && (
                    <TableRow key={r.id + '-pliki'} className="bg-outline-hover hover:bg-outline-hover">
                      <TableCell colSpan={11} className="py-3 pr-4 pl-10">
                        <div className="overflow-hidden rounded-[10px] border border-border bg-card">
                          <div className="border-b border-border px-3 py-2.5 text-xs font-medium text-tertiary-foreground">Pliki wczytane w tym imporcie</div>
                          {files.map(f => (
                            <div key={f.name} className="flex items-center gap-2.5 border-b border-border px-3 py-2.5 text-[13px] last:border-b-0">
                              <FileText className="size-3.5 text-subtle-foreground" /><b className="font-medium">{f.name}</b><Badge variant={FILE_VARIANT[f.tone]}>{f.why}</Badge>
                              <span className="grow" /><span className="text-muted-foreground">{f.rows}</span>
                            </div>
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                  ),
                ]
              })}
            </TableBody>
          </Table>
          <div className="flex items-center gap-1 border-t border-border py-2 pr-2 pl-4 text-xs">
            <span className="text-muted-foreground">1–{runs.length} z {RUNS.length} importów</span><span className="grow" />
            <Button variant="ghost" size="icon" className="size-7" disabled aria-label="Poprzednia strona"><ChevronLeft /></Button>
            {[1, 2, 3, 4].map(p => <span key={p} className={cn('grid h-7 min-w-7 place-items-center rounded-lg px-1.5 tabular-nums', p === 1 ? 'bg-accent-active text-foreground' : 'text-tertiary-foreground')}>{p}</span>)}
            <Button variant="ghost" size="icon" className="size-7" aria-label="Następna strona"><ChevronRight /></Button>
          </div>
        </InsetCard>
      </PageBody>
    </ContentCard>
  )
}

/* ---------- ekrany ---------- */
export const Historia: StoryObj = {
  name: '1. Historia importów',
  parameters: { docs: { description: { story: 'Jeden wiersz na uruchomienie (automatyczne powtórzenia: wynik ostatniej próby i liczba prób). Strzałka na początku wiersza rozwija pliki wczytane w imporcie, reszta wiersza otwiera szczegóły. 8 importów na stronę.' } } },
  render: () => <History />,
}

export const SzczegolyZaimportowane: StoryObj = { name: '2. Szczegóły: zaimportowane', render: () => <Details tab="ok" /> }
export const SzczegolyNiezaimportowane: StoryObj = { name: '3. Szczegóły: niezaimportowane', render: () => <Details tab="err" /> }

export const SzczegolyWiersza: StoryObj = {
  name: '4. Szczegóły wiersza (szuflada)',
  render: () => {
    const row = ROWS.find(r => r.id === '003870')!
    const fields: [string, React.ReactNode][] = [
      ['ID Optima', row.id], ['Imię i nazwisko', row.name], ['Telefon służbowy', row.phone], ['Stanowisko', row.title], ['Dział', row.dept],
      ['Przełożony', row.boss], ['Data zatrudnienia', row.since], ['Forma zatrudnienia', row.contract], ['Status w Optimie', <Badge variant="success" dot>Aktywny</Badge>],
    ]
    return (
      <>
        <Details tab="ok" selected={row.id} />
        <Sheet defaultOpen modal={false}>
          <SheetContent className="m-2 h-[calc(100%-16px)] gap-0 rounded-2xl p-0 sm:max-w-[460px]">
            <SheetHeader className="flex-row items-center gap-3 border-b border-border px-4 py-3.5">
              <PersonAvatar initials={row.initials} tone={row.color + 1} size="default" />
              <div className="flex flex-col gap-0.5"><SheetTitle className="text-[15px]">{row.name}</SheetTitle><SheetDescription className="text-xs">ID Optima {row.id} · wiersz {row.line} w pliku</SheetDescription></div>
            </SheetHeader>
            <div className="flex flex-1 flex-col gap-4 overflow-auto p-4">
              <div className="flex items-center gap-2"><Badge variant="info" dot>{row.op}</Badge><span className="text-xs text-muted-foreground">w imporcie z {LAST.long.split(', ')[1]}, {LAST.time}</span></div>
              <InsetCard icon={<Repeat />} title="Co się zmieniło">
                {row.changes!.map(([label, was, now], i) => (
                  <div key={label} className={cn('flex flex-col gap-1 px-3 py-2.5', i && 'border-t border-border')}>
                    <span className="text-xs text-muted-foreground">{label}</span>
                    <span className="flex items-center gap-1.5 text-[13px]"><s className="text-muted-foreground">{was}</s><ArrowRight className="size-3 text-subtle-foreground" /><b className="font-semibold text-highlight-foreground">{now}</b></span>
                  </div>
                ))}
              </InsetCard>
              <InsetCard icon={<FileText />} title="Dane z Optimy">
                <dl className="text-[13px]">
                  {fields.map(([k, v], i) => (
                    <div key={k} className={cn('grid grid-cols-[140px_1fr] items-center gap-3 px-3 py-2.5', i && 'border-t border-border')}>
                      <dt className="text-xs text-muted-foreground">{k}</dt><dd className="text-foreground">{v}</dd>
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
    )
  },
}

export const ImportNieudany: StoryObj = {
  name: '5. Import nieudany',
  render: () => (
    <ContentCard>
      <DetailHeader run={FAILED} />
      <PageBody>
        <Summary run={FAILED} />
        <div className="flex flex-col gap-3 rounded-xl bg-destructive-muted p-4">
          <div className="flex items-center gap-2.5 text-destructive-muted-foreground"><XCircle className="size-[18px]" /><h2 className="text-[15px] font-semibold">Import nie został wykonany</h2></div>
          <p className="text-[13px] leading-5 text-foreground">Do 02:15 w katalogu wymiany nie pojawił się plik eksportu z Optimy. MS DOS próbował 3 razy (02:00, 02:05, 02:10). Żaden pracownik nie został dodany ani zmieniony.</p>
          <div className="flex flex-col gap-1 rounded-lg border border-border bg-card px-3 py-2.5">
            <span className="text-[11px] text-muted-foreground">Szczegóły dla IT</span>
            {[`ERR_SOURCE_MISSING: brak pliku ${FAILED.file}`, 'Katalog: \\\\optima-exp\\hr\\out · próby: 3 · ostatnia: 02:10:04', 'ID zadania: imp-20261203-0200'].map(l => <code key={l} className="font-mono text-xs leading-[18px] text-secondary-foreground">{l}</code>)}
          </div>
          <div className="flex gap-2"><Button><Repeat />Ponów import teraz</Button><Button variant="outline"><Copy />Kopiuj szczegóły</Button></div>
        </div>
        <InsetCard icon={<Clock />} title="Aktualne dane w MS DOS">
          <div className="flex items-center gap-2.5 px-4 py-3">
            <Badge variant="success" dot>Udany</Badge>
            <span className="flex-1 text-[13px] text-secondary-foreground">Ostatni udany import: 2 grudnia, 02:00. Następny: jutro, 02:00.</span>
            <Button variant="ghost" size="sm">Zobacz import z 2 grudnia<ArrowRight /></Button>
          </div>
        </InsetCard>
      </PageBody>
    </ContentCard>
  ),
}
