import * as React from 'react'
import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Eye, MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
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

/* Akcje wiersza „⋯”: ostatnia kolumna tabeli (44 px). Przycisk widać po najechaniu na wiersz, przy fokusie,
   przy zaznaczonym wierszu i gdy menu jest otwarte; na ekranach dotykowych zawsze. Wiersz musi mieć klasę `group`.
   Kolejność: Podgląd, Edytuj, (separator) Usuń. Usuń zawsze z potwierdzeniem. Prawy klik na wierszu otwiera to samo menu. */
export function RowActions({ label, onView, onEdit, onDelete, defaultOpen }: {
  label: string; onView?: () => void; onEdit?: () => void; onDelete?: () => void; defaultOpen?: boolean
}) {
  return (
    <DropdownMenu defaultOpen={defaultOpen} modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={`Akcje: ${label}`}
          className="size-7 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 group-data-[state=selected]:opacity-100 data-[state=open]:bg-accent-active data-[state=open]:text-foreground data-[state=open]:opacity-100 [@media(hover:none)]:opacity-100">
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
