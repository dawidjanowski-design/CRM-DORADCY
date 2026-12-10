import * as React from 'react'
import {
  BarChart2, Box, Briefcase, Calendar, ChevronDown, FileText, Home, LogOut, Menu, PanelLeft, Search, Settings, Shield, TrendingUp, UserCheck, Users, Volume2, X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Kbd } from '@/components/ui/kbd'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Wordmark } from '@/components/patterns'
// menu 1:1 z prototypu (src/data/nav.ts): te same sekcje, grupy i nazwy modułów
import { NAV, NAV_BOTTOM, type NavSection } from '../../../src/data/nav'

/* Powłoka aplikacji MS DOS (Figma: każdy ekran, pasek L1 + panel L2 + pasek górny):
   - pasek ikon (60 px): sekcje, kreska, sekcje ról; aktywna sekcja na białym kafelku z cieniem; podpowiedź z nazwą po prawej
   - panel modułów (240 px, tło `sidebar`): logo, nazwa sekcji, grupy z tytułami 12 px, pozycje 28 px; aktywna na `accent-active`
   - pasek górny (48 px): wyszukiwarka ⌘K (420 px), „Ostatnio przeglądane”, menu użytkownika
   - karta treści: margines 8 px, promień 12
   Telefon (< 640 px): pasek z menu, logo, lupą i awatarem; menu jako szuflada z oboma kolumnami i kontem na dole. */

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  home: Home, users: Users, calendar: Calendar, 'trending-up': TrendingUp, box: Box, 'volume-2': Volume2, shield: Shield,
  'file-text': FileText, briefcase: Briefcase, 'user-check': UserCheck, settings: Settings, 'bar-chart-2': BarChart2,
}
const SecIcon = ({ name, className }: { name: string; className?: string }) => { const I = ICONS[name] ?? Box; return <I className={className} /> }

export function Rail({ active, compact }: { active: string; compact?: boolean }) {
  const btn = (s: NavSection) => (
    <Tooltip key={s.id}>
      <TooltipTrigger asChild>
        <button aria-label={s.label} aria-pressed={s.id === active}
          className={cn('grid size-9 shrink-0 place-items-center rounded-[10px] text-muted-foreground transition-colors outline-none hover:bg-outline-hover hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&>svg]:size-4',
            s.id === active && 'bg-card text-foreground shadow-[0_0_0_1px_rgba(0,0,0,.06),0_1px_2px_rgba(0,0,0,.06),0_2px_6px_-2px_rgba(0,0,0,.08)] hover:bg-card')}>
          <SecIcon name={s.icon} />
        </button>
      </TooltipTrigger>
      <TooltipContent side="right">{s.label}</TooltipContent>
    </Tooltip>
  )
  return (
    <nav aria-label="Moduły" className={cn('flex w-[60px] shrink-0 flex-col items-center gap-1 pb-3', compact ? 'pt-2' : 'pt-2')}>
      {NAV.map(btn)}
      <span className="my-1.5 h-px w-5 bg-border" />
      {NAV_BOTTOM.map(btn)}
    </nav>
  )
}

export function Panel({ section, activeItem, className }: { section: NavSection; activeItem?: string; className?: string }) {
  return (
    <aside aria-label={section.label} className={cn('flex w-[240px] shrink-0 flex-col', className)}>
      <div className="mt-2 mb-1 flex h-9 items-center gap-2 px-3">
        <span className="grid size-6 place-items-center rounded-[7px] bg-card text-tertiary-foreground shadow-[0_0_0_1px_rgba(0,0,0,.06)] [&>svg]:size-3.5"><SecIcon name={section.icon} /></span>
        <h2 className="text-sm font-semibold text-foreground">{section.label}</h2>
      </div>
      <div className="flex flex-col gap-3 pt-0.5 pr-2 pb-4 pl-1">
        {section.groups.map((g, gi) => (
          <div key={gi}>
            {g.title && <div className="flex h-7 items-center px-2 text-xs text-muted-foreground">{g.title}</div>}
            <ul className="m-0 flex list-none flex-col gap-px p-0">
              {g.items.map(it => (
                <li key={it.label}>
                  <a href="#" aria-current={it.label === activeItem ? 'page' : undefined}
                    className={cn('flex h-7 items-center rounded-lg px-2 text-[13px] font-medium text-tertiary-foreground no-underline transition-colors hover:bg-outline-hover hover:text-foreground',
                      it.label === activeItem && 'bg-accent-active text-foreground hover:bg-accent-active')}>
                    <span className="truncate">{it.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  )
}

export function UserButton({ open }: { open?: boolean }) {
  return (
    <button aria-haspopup="menu" aria-expanded={!!open} aria-label="Menu użytkownika: Marta Wilczek"
      className={cn('flex h-8 items-center gap-2 rounded-lg pr-2 pl-1 text-[13px] font-medium text-foreground hover:bg-outline-hover', open && 'bg-accent-active')}>
      <span className="grid size-6 place-items-center rounded-full bg-avatar-2 text-[10px] font-semibold text-avatar-2-foreground">MW</span>
      <span className="max-sm:hidden">Marta Wilczek</span><ChevronDown className="size-3.5 text-muted-foreground max-sm:hidden" />
    </button>
  )
}

export function SearchButton({ className }: { className?: string }) {
  return (
    <button aria-label="Szukaj modułów i akcji" aria-keyshortcuts="Meta+K Control+K"
      className={cn('flex h-8 w-[420px] max-w-full items-center gap-2 rounded-lg bg-card pr-1.5 pl-2.5 text-[13px] text-muted-foreground shadow-[0_0_0_1px_rgba(0,0,0,.06),0_1px_2px_rgba(0,0,0,.04)]', className)}>
      <Search className="size-3.5" /><span className="flex-1 text-left">Szukaj…</span><Kbd>⌘K</Kbd>
    </button>
  )
}

/** Cała powłoka: pasek ikon + panel + pasek górny + karta treści (desktop). */
export function AppShell({ section = 'sprzedaz', item = 'Transakcje', panel = true, children }: { section?: string; item?: string; panel?: boolean; children: React.ReactNode }) {
  const sec = [...NAV, ...NAV_BOTTOM].find(s => s.id === section)!
  return (
    <div className="flex h-[820px] min-w-[1100px] flex-col bg-background">
      <header className="flex h-12 shrink-0 items-center gap-2 pt-2 pr-2">
        <span className="grid w-[60px] place-items-center">
          <button aria-label={panel ? 'Zwiń panel' : 'Rozwiń panel'} className="grid size-9 place-items-center rounded-[10px] text-muted-foreground hover:bg-outline-hover hover:text-foreground"><PanelLeft className="size-4" /></button>
        </span>
        <span className={cn('flex items-center px-3', panel ? 'w-[240px]' : 'w-auto')}><Wordmark width={104} className="text-foreground" /></span>
        <SearchButton />
        <span className="grow" />
        <button className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-input bg-card px-3 text-[13px] font-medium text-foreground shadow-xs">Ostatnio przeglądane<ChevronDown className="size-3.5 text-muted-foreground" /></button>
        <UserButton />
      </header>
      <div className="flex min-h-0 flex-1">
        <Rail active={section} />
        {panel && <Panel section={sec} activeItem={item} />}
        <main className="m-2 flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl bg-card shadow-[0_0_0_1px_rgba(0,0,0,.06),0_1px_2px_rgba(0,0,0,.04),0_4px_12px_-4px_rgba(0,0,0,.04)]">{children}</main>
      </div>
    </div>
  )
}

/** Telefon: pasek górny i otwarte menu (szuflada z paskiem ikon, panelem i kontem). */
export function MobileShell({ menuOpen, section = 'sprzedaz', item = 'Transakcje', children }: { menuOpen?: boolean; section?: string; item?: string; children?: React.ReactNode }) {
  const sec = [...NAV, ...NAV_BOTTOM].find(s => s.id === section)!
  return (
    <div className="relative flex h-[760px] w-[375px] flex-col overflow-hidden rounded-[28px] bg-background shadow-[0_0_0_1px_rgba(0,0,0,.08)]">
      <header className="flex h-12 shrink-0 items-center gap-2 px-2 pt-2">
        <button aria-label="Otwórz menu" aria-expanded={!!menuOpen} className="grid size-9 place-items-center rounded-[10px] text-muted-foreground"><Menu className="size-4" /></button>
        <Wordmark width={96} className="text-foreground" />
        <span className="grow" />
        <button aria-label="Szukaj modułów i akcji" className="grid size-8 place-items-center rounded-lg bg-card text-muted-foreground shadow-[0_0_0_1px_rgba(0,0,0,.06)]"><Search className="size-3.5" /></button>
        <UserButton />
      </header>
      <main className="m-2 flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl bg-card shadow-[0_0_0_1px_rgba(0,0,0,.06)]">{children}</main>
      {menuOpen && <>
        <div className="absolute inset-0 bg-scrim" aria-hidden="true" />
        <div role="dialog" aria-modal="true" aria-label="Menu" className="absolute inset-y-2 left-2 flex w-[324px] flex-col overflow-hidden rounded-2xl bg-sidebar shadow-[0_12px_32px_-8px_rgba(0,0,0,.25)]">
          <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border pr-2 pl-4">
            <Wordmark width={96} className="text-foreground" /><span className="grow" />
            <button aria-label="Zamknij menu" className="grid size-8 place-items-center rounded-lg text-muted-foreground"><X className="size-4" /></button>
          </div>
          <div className="flex min-h-0 flex-1 overflow-y-auto">
            <Rail active={section} compact />
            <Panel section={sec} activeItem={item} className="w-auto min-w-0 flex-1" />
          </div>
          <div className="flex h-14 shrink-0 items-center gap-2.5 border-t border-border pr-2 pl-3">
            <span className="grid size-8 place-items-center rounded-full bg-avatar-2 text-xs font-semibold text-avatar-2-foreground">MW</span>
            <span className="flex min-w-0 flex-1 flex-col"><span className="truncate text-[13px] font-semibold text-foreground">Marta Wilczek</span><span className="truncate text-xs text-muted-foreground">Administrator CBU</span></span>
            <button aria-label="Wyloguj" className="grid size-8 place-items-center rounded-lg text-muted-foreground"><LogOut className="size-4" /></button>
          </div>
        </div>
      </>}
    </div>
  )
}

