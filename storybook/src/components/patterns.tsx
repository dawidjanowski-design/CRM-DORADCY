import * as React from 'react'
import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Check, ChevronDown, Download, Eye, GitMerge, MoreHorizontal, Pencil, Trash2, X } from 'lucide-react'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { WORDMARK } from '../../../src/data/brand'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

/* Wzorce MS DOS: powtarzalne kawałki ekranów z Figmy (plik ERP-UI), złożone z tokenów i komponentów shadcn.
   To przykład kompozycji, nie gotowa biblioteka: kopiuj i dostosowuj w aplikacji. */

/** Karta treści: biała powierzchnia ekranu na tle aplikacji (promień 12, pierścień zamiast obramowania). */
export function ContentCard({ className, ...props }: React.ComponentProps<'main'>) {
  return <main className={cn('flex min-h-0 flex-col overflow-hidden rounded-xl bg-card text-card-foreground shadow-[0_0_0_1px_rgba(0,0,0,.06),0_1px_2px_rgba(0,0,0,.04),0_4px_12px_-4px_rgba(0,0,0,.04)]', className)} {...props} />
}

/** Nagłówek strony: 52 px, ikona modułu, tytuł lub okruszki, meta, akcje po prawej. */
export function PageHeader({ icon, title, crumbs, meta, actions }: {
  icon?: React.ReactNode; title: string; crumbs?: string[]; meta?: React.ReactNode; actions?: React.ReactNode
}) {
  return (
    <header className="flex min-h-[52px] flex-wrap items-center gap-2.5 border-b border-border py-2.5 pr-3 pl-5">
      {icon && <span className="text-tertiary-foreground [&>svg]:size-4">{icon}</span>}
      {crumbs?.map(c => (
        <React.Fragment key={c}>
          <span className="text-sm font-medium text-tertiary-foreground">{c}</span>
          <span className="text-sm text-subtle-foreground">/</span>
        </React.Fragment>
      ))}
      <h1 className="text-sm font-semibold text-foreground">{title}</h1>
      {meta && <><span className="h-4 w-px bg-border" /><span className="text-xs text-muted-foreground">{meta}</span></>}
      <span className="grow" />
      {actions}
    </header>
  )
}

/** Treść strony: odstęp 20 od krawędzi karty, 16 między sekcjami. */
export function PageBody({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('flex flex-col gap-4 p-5', className)} {...props} />
}

/** Karta inset: szara ramka (muted, promień 14, 4 px) z tytułem 36 px i białym wnętrzem (promień 10). Każda tabela i lista siedzi w niej. */
export function InsetCard({ icon, title, count, right, children, className }: {
  icon?: React.ReactNode; title: string; count?: React.ReactNode; right?: React.ReactNode; children: React.ReactNode; className?: string
}) {
  return (
    <section className={cn('rounded-[14px] bg-muted px-1 pb-1', className)}>
      <div className="flex h-9 items-center gap-2 px-2">
        {icon && <span className="text-tertiary-foreground [&>svg]:size-3.5">{icon}</span>}
        <h2 className="text-[13px] font-semibold text-foreground">{title}</h2>
        {count !== undefined && <span className="rounded-full bg-badge px-1.5 text-[11px] font-medium text-secondary-foreground tabular-nums">{count}</span>}
        <span className="grow" />
        {right}
      </div>
      <div className="overflow-hidden rounded-[10px] border border-border bg-card">{children}</div>
    </section>
  )
}

/** Kafelki z liczbami (podsumowanie importu): równe kolumny rozdzielone linią. */
export function StatTiles({ items }: { items: { label: string; value: string; tone?: 'destructive' | 'muted' }[] }) {
  return (
    <div className="grid divide-x divide-border" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>
      {items.map(i => (
        <div key={i.label} className="flex flex-col gap-1 px-4 py-3.5">
          <span className="text-xs text-muted-foreground">{i.label}</span>
          <span className={cn('text-[22px] leading-7 font-semibold tabular-nums', i.tone === 'destructive' ? 'text-destructive-muted-foreground' : i.tone === 'muted' ? 'text-muted-foreground' : 'text-foreground')}>{i.value}</span>
        </div>
      ))}
    </div>
  )
}

/** Awatar z inicjałami w jednym z 6 kolorów (tokeny avatar-1…6). */
const AV = [
  'bg-avatar-1 text-avatar-1-foreground', 'bg-avatar-2 text-avatar-2-foreground', 'bg-avatar-3 text-avatar-3-foreground',
  'bg-avatar-4 text-avatar-4-foreground', 'bg-avatar-5 text-avatar-5-foreground', 'bg-avatar-6 text-avatar-6-foreground',
]
export function PersonAvatar({ initials, tone = 1, size = 'sm' }: { initials: string; tone?: number; size?: 'sm' | 'default' | 'lg' }) {
  return <Avatar size={size}><AvatarFallback className={AV[(tone - 1) % 6]}>{initials}</AvatarFallback></Avatar>
}

/** Pusty stan: ikona w kafelku, tytuł, jedno zdanie, opcjonalna akcja. */
export function EmptyState({ icon, title, hint, action }: { icon: React.ReactNode; title: string; hint: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-1.5 px-6 py-10 text-center">
      <span className="mb-2 flex size-10 items-center justify-center rounded-xl bg-secondary text-tertiary-foreground [&>svg]:size-[18px]">{icon}</span>
      <b className="text-[13px] font-semibold text-foreground">{title}</b>
      <span className="max-w-xs text-xs text-muted-foreground">{hint}</span>
      {action && <div className="mt-3">{action}</div>}
    </div>
  )
}

/* Akcje wiersza „⋯”: ostatnia kolumna tabeli (44 px), przycisk zawsze widoczny w każdym wierszu.
   Po najechaniu na wiersz ikona ciemnieje (wiersz z klasą `group`), otwarte menu ma tło `accent-active`.
   Kolejność: Podgląd, Edytuj, (separator) Usuń. Usuń zawsze z potwierdzeniem. Prawy klik na wierszu otwiera to samo menu. */
export function RowActions({ label, onView, onEdit, onDelete, defaultOpen }: {
  label: string; onView?: () => void; onEdit?: () => void; onDelete?: () => void; defaultOpen?: boolean
}) {
  return (
    <DropdownMenu defaultOpen={defaultOpen} modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={`Akcje: ${label}`}
          className="size-7 text-muted-foreground group-hover:text-foreground data-[state=open]:bg-accent-active data-[state=open]:text-foreground">
          <MoreHorizontal />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onSelect={onView}><Eye />Podgląd<DropdownMenuShortcut>Enter</DropdownMenuShortcut></DropdownMenuItem>
        <DropdownMenuItem onSelect={onEdit}><Pencil />Edytuj</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onSelect={onDelete}><Trash2 />Usuń<DropdownMenuShortcut>Del</DropdownMenuShortcut></DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/* ---------- Filtr „Etykieta | Wartość ⌄” ----------
   Pigułka nad tabelą. Klik otwiera listę z wyszukiwaniem (Popover + Command), opcje z licznikami.
   `multi`: checkboxy, menu zostaje otwarte, na dole „Wyczyść”. Bez `multi`: jedna opcja, menu się zamyka.
   Aktywny filtr ma tło `highlight-muted`; nieaktywny pokazuje „Dowolny” / „Wszystkie”. */
export type FilterOption = { value: string; label: string; count?: number; lead?: React.ReactNode }
export function FilterPill({ label, options, value, onChange, multi, allLabel = 'Dowolny', defaultOpen, search = true }: {
  label: string; options: FilterOption[]; value: string[]; onChange: (v: string[]) => void; multi?: boolean; allLabel?: string; defaultOpen?: boolean; search?: boolean
}) {
  const [open, setOpen] = React.useState(!!defaultOpen)
  const on = value.length > 0
  const shown = !on ? allLabel : value.length === 1 ? options.find(o => o.value === value[0])?.label : `${value.length} wybrane`
  const pick = (v: string) => {
    if (!multi) { onChange([v]); setOpen(false); return }
    onChange(value.includes(v) ? value.filter(x => x !== v) : [...value, v])
  }
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button className={cn('inline-flex h-7 items-stretch overflow-hidden rounded-lg border text-[13px] font-medium outline-none transition-colors focus-visible:ring-4 focus-visible:ring-ring-halo',
          on ? 'border-highlight-border bg-highlight-muted text-highlight-foreground hover:bg-highlight-muted-hover' : 'border-border bg-card text-foreground hover:bg-outline-hover')}>
          <span className={cn('flex items-center border-r px-2.5', on ? 'border-highlight-border' : 'border-border text-tertiary-foreground')}>{label}</span>
          <span className="flex items-center gap-1 px-2">{shown}{multi && value.length > 1 && <span className="rounded-full bg-highlight px-1.5 text-[11px] leading-4 text-primary-foreground">{value.length}</span>}<ChevronDown className="size-3.5 opacity-70" /></span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-60">
        <Command>
          {search && <CommandInput placeholder={`Szukaj: ${label.toLowerCase()}`} className="h-9 text-[13px]" wrapperClassName="h-9 px-2.5" />}
          <CommandList>
            <CommandEmpty>Nic nie pasuje</CommandEmpty>
            <CommandGroup heading={label}>
              {options.map(o => {
                const sel = value.includes(o.value)
                return (
                  <CommandItem key={o.value} value={o.label} onSelect={() => pick(o.value)} role={multi ? 'menuitemcheckbox' : 'menuitemradio'} aria-checked={sel}>
                    {multi
                      ? <span className={cn('grid size-3.5 place-items-center rounded-[4px] shadow-[inset_0_0_0_1px_var(--input-strong)]', sel && 'bg-highlight shadow-none')}>{sel && <Check className="size-2.5 text-primary-foreground" strokeWidth={3} />}</span>
                      : <span className={cn('size-3.5 rounded-full shadow-[inset_0_0_0_1px_var(--input-strong)]', sel && 'shadow-[inset_0_0_0_4px_var(--highlight)]')} />}
                    {o.lead}<span className="min-w-0 flex-1 truncate">{o.label}</span>
                    {o.count !== undefined && <span className="text-xs tabular-nums text-muted-foreground">{o.count}</span>}
                  </CommandItem>
                )
              })}
            </CommandGroup>
          </CommandList>
          {multi && (
            <div className="mt-1 flex h-9 items-center border-t border-border px-2.5 text-xs text-muted-foreground">
              <span>{value.length ? `Wybrano: ${value.length}` : 'Wszystkie'}</span>
              <button className="ml-auto rounded-md px-2 py-1 font-medium text-foreground hover:bg-accent disabled:text-disabled-foreground disabled:hover:bg-transparent" disabled={!value.length} onClick={() => onChange([])}>Wyczyść</button>
            </div>
          )}
        </Command>
      </PopoverContent>
    </Popover>
  )
}

/* ---------- Pasek akcji masowych ----------
   Ciemna pigułka nad stopką tabeli, widoczna tylko gdy coś jest zaznaczone. Liczba, „×” (odznacz, też Esc),
   akcje, separator, „Usuń” na czerwono. W aplikacji: pozycja absolute w karcie tabeli, bottom 56 px. */
export function BulkActions({ count, className, children }: { count: number; className?: string; children?: React.ReactNode }) {
  const a = 'inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-primary-accent [&>svg]:size-3.5'
  const word = count === 1 ? 'zaznaczona' : count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 12 || count % 100 > 14) ? 'zaznaczone' : 'zaznaczonych'
  return (
    <div className={cn('inline-flex items-center gap-0.5 rounded-xl bg-primary p-1 shadow-[0_8px_24px_-6px_rgba(0,0,0,.35)]', className)} role="toolbar" aria-label="Akcje na zaznaczonych">
      <span className="px-2.5 text-[13px] text-primary-muted-foreground"><b className="font-semibold text-primary-foreground tabular-nums">{count}</b> {word}</span>
      <button className={a} aria-label="Odznacz wszystkie (Esc)"><X /></button>
      <span className="mx-1 h-4 w-px bg-primary-border" />
      {children ?? <>
        <button className={a}><Pencil />Masowa aktualizacja</button>
        <button className={a}><GitMerge />Połącz duplikaty</button>
        <button className={a}><Download />Eksportuj</button>
        <span className="mx-1 h-4 w-px bg-primary-border" />
        <button className={cn(a, 'text-destructive-inverse')}><Trash2 />Usuń</button>
      </>}
    </div>
  )
}

/* ---------- Lista klucz–wartość ----------
   Pola w szufladach szczegółów i podglądach: etykieta `muted-foreground` po lewej (150 px), wartość `foreground`.
   Wiersze 40 px, kreska `border` między nimi. Zwykle w karcie inset. */
export function KeyValueList({ items, labelWidth = 150, className }: { items: [React.ReactNode, React.ReactNode][]; labelWidth?: number; className?: string }) {
  return (
    <dl className={cn('m-0 flex flex-col', className)}>
      {items.map(([k, v], i) => (
        <div key={i} className="grid min-h-10 items-center gap-3 border-b border-border px-3 py-2 last:border-b-0" style={{ gridTemplateColumns: `${labelWidth}px minmax(0,1fr)` }}>
          <dt className="flex items-center gap-2 text-xs text-muted-foreground [&>svg]:size-3.5 [&>svg]:text-subtle-foreground">{k}</dt>
          <dd className="m-0 flex min-w-0 items-center gap-2 text-[13px] text-foreground">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/* ---------- Logo ---------- */
export function Wordmark({ width = 112, className }: { width?: number; className?: string }) {
  return (
    <svg className={className} width={width} height={width * 17 / 112} viewBox="0 0 112 17" role="img" aria-label="Michael / Ström Dom Maklerski">
      {WORDMARK.map((d, i) => <path key={i} d={d} fill="currentColor" />)}
    </svg>
  )
}

export function MicrosoftMark({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      <rect width="7.5" height="7.5" fill="#F25022" /><rect x="8.5" width="7.5" height="7.5" fill="#7FBA00" />
      <rect y="8.5" width="7.5" height="7.5" fill="#00A4EF" /><rect x="8.5" y="8.5" width="7.5" height="7.5" fill="#FFB900" />
    </svg>
  )
}
