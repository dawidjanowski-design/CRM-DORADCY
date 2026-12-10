import type { Meta, StoryObj } from '@storybook/react'
import { Plus, TrendingUp, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AppShell, MobileShell } from '@/components/app-shell'
import { EmptyState, PageBody, PageHeader } from '@/components/patterns'
import { Inbox } from 'lucide-react'

/* Powłoka aplikacji: nawigacja, pasek górny i karta treści. Menu 1:1 z prototypu (src/data/nav.ts).
   Kod: src/components/app-shell.tsx. W aplikacji odpowiada temu shadcn `sidebar` (dwie kolumny: ikony + panel). */
const meta: Meta = {
  title: 'Ekrany/Powłoka aplikacji',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
}
export default meta

const Content = () => (
  <>
    <PageHeader icon={<TrendingUp />} title="Transakcje" meta="134 588 rekordów" actions={<><Button variant="outline"><Upload />Importuj</Button><Button><Plus />Utwórz</Button></>} />
    <PageBody><EmptyState icon={<Inbox />} title="Tu jest treść modułu" hint="Tabela, filtry i szczegóły: patrz Ekrany → Transakcje." /></PageBody>
  </>
)

export const Desktop: StoryObj = {
  name: 'Desktop',
  parameters: { docs: { description: { story: [
    '**Pasek ikon (60 px):** sekcje z menu, kreska, sekcje zależne od roli (SINF, Dep. Prawny, Kadry, IT). Aktywna sekcja na białym kafelku z cieniem. Nazwa sekcji w podpowiedzi po najechaniu. Strzałki góra / dół przechodzą między sekcjami.',
    '**Panel (240 px):** nazwa sekcji, grupy z tytułami 12 px `muted-foreground`, pozycje 28 px w `tertiary-foreground`; aktywna na `accent-active`. Grupy można zwijać. Pozycje bez uprawnień nie są pokazywane.',
    '**Pasek górny (48 px):** przełącznik panelu nad paskiem ikon, logo nad panelem (zwijanie panelu nie przesuwa ani logo, ani wyszukiwarki), wyszukiwarka ⌘K, „Ostatnio przeglądane”, menu użytkownika.',
  ].join('\n\n') } } },
  render: () => <AppShell><Content /></AppShell>,
}

export const ZwinietyPanel: StoryObj = {
  name: 'Zwinięty panel',
  parameters: { docs: { description: { story: 'Po zwinięciu zostaje sam pasek ikon, a karta treści zajmuje całą szerokość. Kliknięcie sekcji znowu otwiera panel.' } } },
  render: () => <AppShell panel={false}><Content /></AppShell>,
}

export const Telefon: StoryObj = {
  name: 'Telefon',
  parameters: { layout: 'centered', docs: { description: { story: 'Poniżej 640 px: pasek z menu, logo, lupą (⌘K) i awatarem. Treść w karcie na całą szerokość.' } } },
  render: () => <div className="p-6"><MobileShell><Content /></MobileShell></div>,
}

export const TelefonMenu: StoryObj = {
  name: 'Telefon: otwarte menu',
  parameters: { layout: 'centered', docs: { description: { story: 'Menu jako szuflada: logo i „×” na górze, pasek ikon i panel obok siebie, konto i wylogowanie na dole. Wybór sekcji zmienia panel, wybór modułu zamyka menu. Esc zamyka i wraca fokusem na przycisk menu, tło jest zablokowane.' } } },
  render: () => <div className="p-6"><MobileShell menuOpen><Content /></MobileShell></div>,
}
