import { ArrowRight, Check, ChevronRight, Plus, Search, User, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

/* Strona startowa Storybooka: co to jest, jak zacząć, jak czytać nazwy tokenów, który token kiedy. */

const LINKS = [
  { label: 'Storybook', href: 'https://ms-dos-storybook.vercel.app', note: 'ten dokument' },
  { label: 'Figma · ERP-UI', href: 'https://www.figma.com/design/GxnxDCFK1ch6gyUihOhvPo/ERP-UI', note: 'ekrany i zmienne „MS DOS · kolory”' },
  { label: 'GitHub · CRM-DORADCY', href: 'https://github.com/dawidjanowski-design/CRM-DORADCY', note: 'design-system/ i storybook/' },
]

const Code = ({ children }: { children: React.ReactNode }) => <code className="rounded bg-secondary px-1 py-0.5 font-mono text-[12px] text-secondary-foreground">{children}</code>
const Block = ({ children }: { children: string }) => (
  <pre className="overflow-x-auto rounded-[10px] bg-primary p-4 font-mono text-[12px] leading-5 text-primary-foreground"><code>{children}</code></pre>
)
const Section = ({ n, title, children }: { n: string; title: string; children: React.ReactNode }) => (
  <section className="flex flex-col gap-4">
    <h2 className="flex items-center gap-3 text-lg font-semibold text-foreground">
      <span className="flex size-6 items-center justify-center rounded-md bg-secondary font-mono text-xs text-secondary-foreground">{n}</span>{title}
    </h2>
    {children}
  </section>
)
const Inset = ({ title, children }: { title?: string; children: React.ReactNode }) => (
  <div className="rounded-[14px] bg-muted p-1">
    {title && <div className="flex h-9 items-center px-3 text-[13px] font-semibold text-foreground">{title}</div>}
    <div className="overflow-hidden rounded-[10px] border border-border bg-card">{children}</div>
  </div>
)
const Table = ({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) => (
  <table className="w-full text-left text-[13px]">
    <thead><tr className="border-b border-border text-xs text-tertiary-foreground">{head.map(h => <th key={h} className="h-10 px-4 font-medium">{h}</th>)}</tr></thead>
    <tbody className="[&>tr:last-child]:border-0">
      {rows.map((r, i) => <tr key={i} className="border-b border-border align-top">{r.map((c, j) => <td key={j} className="px-4 py-2.5 text-foreground">{c}</td>)}</tr>)}
    </tbody>
  </table>
)

const NAMING: [string, string, string][] = [
  ['nazwa', 'tło lub wypełnienie', 'bg-primary, bg-card, bg-success'],
  ['nazwa-foreground', 'tekst i ikony na tym tle', 'text-primary-foreground, text-card-foreground'],
  ['nazwa-muted', 'jasne tło statusu lub tagu', 'bg-success-muted, bg-highlight-muted'],
  ['nazwa-muted-foreground', 'tekst na jasnym tle (≥ 5.5:1)', 'text-success-muted-foreground'],
  ['nazwa-hover / -active', 'stan po najechaniu / wybrany', 'hover:bg-primary-hover, bg-accent-active'],
  ['nazwa-border / -halo', 'obwódka / poświata focusu', 'border-highlight-border, ring-ring-halo'],
  ['nazwa-inverse', 'ten sam sens na ciemnym tle', 'text-destructive-inverse, outline-ring-inverse'],
]

/* hierarchia tekstu: od najmocniejszego; kontrast liczony na card (#FFF) */
const TEXT: { token: string; hex: string; ratio: string; use: string; sample: string; cls: string; icon?: boolean }[] = [
  { token: 'foreground', hex: '#222222', ratio: '15.9', use: 'tytuły, treść, wartości w tabeli', sample: 'Jan Kolasa · 103,74 PLN', cls: 'text-foreground' },
  { token: 'secondary-foreground', hex: '#555555', ratio: '7.5', use: 'tekst drugorzędny, chipy, opisy w akapitach', sample: 'Tylko moje elementy', cls: 'text-secondary-foreground' },
  { token: 'tertiary-foreground', hex: '#666666', ratio: '5.7', use: 'nawigacja, nagłówki kolumn, daty, etykiety', sample: 'Data rozliczenia', cls: 'text-tertiary-foreground' },
  { token: 'muted-foreground', hex: '#727272', ratio: '4.8', use: 'meta, opisy pod tytułem, placeholdery, liczniki', sample: '134 588 rekordów', cls: 'text-muted-foreground' },
  { token: 'subtle-foreground', hex: '#8A8A8A', ratio: '3.5', use: 'tylko ikony, strzałki i kursory, nigdy tekst', sample: '', cls: 'text-subtle-foreground', icon: true },
  { token: 'disabled-foreground', hex: '#C4C4C4', ratio: '1.7', use: 'elementy wyłączone (WCAG ich nie obejmuje)', sample: 'Niedostępne', cls: 'text-disabled-foreground' },
]

const WHEN: [string, string][] = [
  ['Tło aplikacji, panel nawigacji', 'bg-background'],
  ['Karta, menu, dialog, szuflada', 'bg-card · bg-popover'],
  ['Zagłębione tło, ramka karty inset', 'bg-muted'],
  ['Tytuł, treść, wartość w komórce', 'text-foreground'],
  ['Tekst drugorzędny, etykieta', 'text-secondary-foreground · text-tertiary-foreground'],
  ['Opis, meta, placeholder', 'text-muted-foreground'],
  ['Ikona w spoczynku, strzałka (nie tekst!)', 'text-subtle-foreground'],
  ['Linia podziału, obwódka tabeli', 'border-border'],
  ['Obwódka pola / checkboxa', 'border-input · border-input-strong'],
  ['Główny przycisk', 'bg-primary text-primary-foreground hover:bg-primary-hover'],
  ['Hover wiersza, pigułki, przycisku outline', 'hover:bg-outline-hover'],
  ['Hover przycisku ghost, pozycji menu', 'hover:bg-accent hover:text-accent-foreground'],
  ['Zaznaczony wiersz, aktywny filtr', 'bg-highlight-muted text-highlight-foreground'],
  ['Focus', 'outline-ring (2 px) · pole: ring-4 ring-ring-halo'],
  ['Status: udany / ostrzeżenie / błąd / info', 'bg-{success|warning|destructive|info}-muted + text-…-muted-foreground'],
  ['Przyciemnienie pod dialogiem', 'bg-scrim'],
]

export function Wprowadzenie() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-12 bg-background px-8 py-10 font-sans text-foreground antialiased">
      {/* nagłówek */}
      <header className="flex flex-col gap-4">
        <span className="w-fit rounded-md bg-secondary px-2 py-0.5 font-mono text-xs text-secondary-foreground">MS DOS · design system</span>
        <h1 className="text-3xl font-semibold tracking-tight">Kolory i komponenty MS DOS</h1>
        <p className="max-w-2xl text-[15px] leading-6 text-secondary-foreground">
          Jeden zestaw tokenów kolorów dla Figmy, prototypu i aplikacji. Nazwy pochodzą z <b className="text-foreground">shadcn/ui</b>, więc komponenty shadcn działają od razu, a każdy token jest klasą <b className="text-foreground">Tailwinda v4</b>: <Code>bg-card</Code>, <Code>text-muted-foreground</Code>, <Code>bg-success-muted</Code>.
        </p>
        <div className="grid grid-cols-3 gap-3">
          {LINKS.map(l => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="group flex flex-col gap-1 rounded-xl border border-border bg-card p-4 no-underline transition-colors hover:bg-outline-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              <span className="flex items-center gap-1.5 text-[13px] font-semibold text-foreground">{l.label}<ArrowRight className="size-3.5 text-subtle-foreground transition-transform group-hover:translate-x-0.5" /></span>
              <span className="text-xs text-muted-foreground">{l.note}</span>
            </a>
          ))}
        </div>
      </header>

      <Section n="1" title="Szybki start w aplikacji">
        <ol className="flex list-decimal flex-col gap-3 pl-5 text-[14px] leading-6 text-secondary-foreground marker:text-muted-foreground">
          <li>Skopiuj <Code>design-system/dist/globals.css</Code> w miejsce <Code>app/globals.css</Code> (albo <Code>src/index.css</Code>). Plik zawiera <Code>@import "tailwindcss"</Code>, zmienne w <Code>:root</Code> i <Code>@theme inline</Code>, które robi z nich klasy.</li>
          <li>W <Code>components.json</Code> zostaw <Code>"cssVariables": true</Code>, a <Code>tailwind.css</Code> ustaw na ten plik.</li>
          <li>Dodawaj komponenty jak zwykle przez <Code>npx shadcn add button</Code>. Wygląd i stany MS DOS (wysokość 32 px, hover, focus) skopiuj z <Code>storybook/src/components/ui</Code>.</li>
          <li>Fonty: Inter (teksty) i JetBrains Mono (kody techniczne). <Code>--font-sans</Code> i <Code>--font-mono</Code> są już w <Code>@theme</Code>.</li>
        </ol>
        <Block>{`<div className="rounded-xl bg-card text-card-foreground">
  <p className="text-muted-foreground">Ostatni import · 8 grudnia, 02:00</p>
  <Badge variant="success" dot>Udany</Badge>
  <Button>Utwórz</Button>
  <Button variant="outline">Eksportuj</Button>
</div>`}</Block>
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-4">
          <span className="text-[13px] text-muted-foreground">Ostatni import · 8 grudnia, 02:00</span>
          <Badge variant="success" dot>Udany</Badge>
          <Button><Plus />Utwórz</Button>
          <Button variant="outline">Eksportuj</Button>
          <Input className="w-56" placeholder="Szukaj po ID Optima" />
        </div>
      </Section>

      <Section n="2" title="Jak czytać nazwy tokenów">
        <p className="max-w-2xl text-[14px] leading-6 text-secondary-foreground">Konwencja jest taka jak w shadcn: rdzeń mówi, do czego służy kolor, a końcówka, w jakiej roli. Para tło + tekst zawsze ma ten sam rdzeń, dzięki temu kontrast jest sprawdzony z góry.</p>
        <Inset>
          <Table head={['Wzór', 'Znaczenie', 'Przykłady klas']} rows={NAMING.map(([a, b, c]) => [<Code key="a">{a}</Code>, b, <span key="c" className="font-mono text-xs text-secondary-foreground">{c}</span>])} />
        </Inset>
      </Section>

      <Section n="3" title="Hierarchia tekstu">
        <p className="max-w-2xl text-[14px] leading-6 text-secondary-foreground">
          W shadcn <b className="text-foreground">muted</b> znaczy „przygaszony”: to tekst drugiego planu, nie główny. Główną treść piszemy w <Code>foreground</Code>.
          Każdy stopień ma swoją rolę i kontrast co najmniej 4.5:1 (poza ikonami i wyłączonymi). Szarość mówi, co jest treścią, a co komentarzem.
        </p>
        <Inset title="Od najmocniejszego">
          <table className="w-full table-fixed text-left text-[13px]">
            <thead><tr className="border-b border-border text-xs text-tertiary-foreground">
              <th className="h-10 w-[26%] px-4 font-medium">Token</th><th className="w-[28%] px-4 font-medium">Przykład</th><th className="px-4 font-medium">Do czego</th><th className="w-24 px-4 text-right font-medium">Kontrast</th>
            </tr></thead>
            <tbody className="[&>tr:last-child]:border-0">
              {TEXT.map(t => (
                <tr key={t.token} className="border-b border-border align-middle">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2"><span className="size-3 shrink-0 rounded-full" style={{ background: t.hex }} /><code className="font-mono text-[12px] text-foreground">{t.token}</code></div>
                    <div className="mt-0.5 pl-5 font-mono text-[11px] text-muted-foreground">{t.hex}</div>
                  </td>
                  <td className={`px-4 py-3 ${t.cls}`}>{t.icon ? <span className="flex items-center gap-2"><Search className="size-4" /><ChevronRight className="size-4" /><span className="text-xs text-muted-foreground">(ikony)</span></span> : <span className={t.token === 'foreground' ? 'font-semibold' : ''}>{t.sample}</span>}</td>
                  <td className="px-4 py-3 text-secondary-foreground">{t.use}</td>
                  <td className={`px-4 py-3 text-right tabular-nums ${Number(t.ratio) >= 4.5 ? 'text-success-muted-foreground' : 'text-muted-foreground'}`}>{t.ratio}:1</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Inset>
        <div className="rounded-xl border border-border bg-card p-5">
          <span className="text-xs text-tertiary-foreground">Wszystkie stopnie razem</span>
          <div className="mt-2 flex items-baseline gap-3">
            <h3 className="text-[15px] font-semibold text-foreground">Transakcje</h3>
            <span className="text-[13px] text-muted-foreground">134 588 rekordów</span>
          </div>
          <div className="mt-3 grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-t border-border pt-3 text-[13px]">
            <span className="flex items-center gap-1.5 text-xs text-tertiary-foreground"><User className="size-3.5 text-subtle-foreground" />Klient</span>
            <span className="text-xs text-tertiary-foreground">Wartość</span>
            <span className="font-medium text-foreground">Anna Wójcik <span className="font-normal text-muted-foreground">· Doradca klienta</span></span>
            <span className="tabular-nums text-foreground">1 012,50 <span className="text-muted-foreground">PLN</span></span>
          </div>
        </div>
        <Inset title="Gdzie szukać koloru tekstu">
          <div className="grid grid-cols-2 divide-x divide-border text-[13px]">
            <div className="flex flex-col gap-2 p-4">
              <span className="font-semibold text-foreground">W grupie swojego tła</span>
              <p className="leading-5 text-secondary-foreground">Tekst, który ma parę z tłem: <Code>foreground</Code> (base), <Code>card-foreground</Code>, <Code>muted-foreground</Code>, <Code>secondary-foreground</Code>, <Code>primary-foreground</Code>, <Code>success-muted-foreground</Code>…</p>
            </div>
            <div className="flex flex-col gap-2 p-4">
              <span className="font-semibold text-foreground">W grupie <code className="font-mono">text</code></span>
              <p className="leading-5 text-secondary-foreground">Dodatkowe stopnie bez pary, na dowolnym jasnym tle:</p>
              <ul className="flex list-disc flex-col gap-1 pl-4 leading-5 text-secondary-foreground marker:text-muted-foreground">
                <li><Code>tertiary-foreground</Code>: nagłówki kolumn, nieaktywne zakładki i menu, przyciski ghost, daty, meta w nagłówku strony</li>
                <li><Code>subtle-foreground</Code>: tylko ikony (lupa, strzałki, chevrony)</li>
                <li><Code>disabled-foreground</Code>: wyłączone opcje i paginacja</li>
              </ul>
            </div>
          </div>
        </Inset>
      </Section>

      <Section n="4" title="Tekst w kontrolkach">
        <p className="max-w-2xl text-[14px] leading-6 text-secondary-foreground">Tekst kontrolki bierze kolor z pary jej tła. Rozmiar: 13 px medium, w plakietkach 12 px. Szary <Code>muted-foreground</Code> to w kontrolkach tylko placeholder i podpowiedź; to, co użytkownik wpisał lub wybrał, ma zawsze pełny <Code>foreground</Code>.</p>
        <Inset title="Przyciski">
          <Table head={['Wariant', 'Wygląd', 'Tekst i ikona']} rows={[
            ['Główny (default)', <Button key="p" size="sm"><Plus />Utwórz</Button>, <Code key="c">primary-foreground</Code>],
            ['Outline', <Button key="o" size="sm" variant="outline">Eksportuj</Button>, <Code key="c">foreground</Code>],
            ['Secondary', <Button key="s" size="sm" variant="secondary">Anuluj</Button>, <Code key="c">secondary-foreground</Code>],
            ['Ghost', <Button key="g" size="sm" variant="ghost">Wyczyść</Button>, <span key="c"><Code>tertiary-foreground</Code>, hover <Code>accent-foreground</Code></span>],
            ['Destructive', <Button key="d" size="sm" variant="destructive">Usuń</Button>, <Code key="c">destructive-muted-foreground</Code>],
            ['Link', <Button key="l" size="sm" variant="link">Zobacz szczegóły</Button>, <Code key="c">highlight-foreground</Code>],
          ]} />
        </Inset>
        <Inset title="Formularze">
          <Table head={['Element', 'Wygląd', 'Token']} rows={[
            ['Etykieta pola', <span key="w" className="text-[13px] font-medium text-foreground">ID Optima</span>, <span key="c"><Code>foreground</Code>, medium</span>],
            ['Placeholder', <Input key="w" className="h-7 w-48" placeholder="np. 004218" />, <Code key="c">muted-foreground</Code>],
            ['Wpisana wartość', <Input key="w" className="h-7 w-48" defaultValue="004218" />, <Code key="c">foreground</Code>],
            ['Podpowiedź pod polem', <span key="w" className="text-xs text-muted-foreground">Znajdziesz je w kartotece Optimy.</span>, <Code key="c">muted-foreground</Code>],
            ['Komunikat błędu', <span key="w" className="text-xs text-destructive-muted-foreground">Dział D-017 nie istnieje.</span>, <Code key="c">destructive-muted-foreground</Code>],
            ['Pole wyłączone', <Input key="w" className="h-7 w-48" disabled defaultValue="m.wilczek@ms-dm.pl" />, <span key="c">ten sam kolor, <Code>opacity .45</Code></span>],
          ]} />
        </Inset>
        <Inset title="Pozostałe">
          <Table head={['Element', 'Wygląd', 'Token']} rows={[
            ['Zakładka nieaktywna / aktywna', <span key="w" className="inline-flex gap-0.5 rounded-lg bg-secondary p-0.5 text-[13px] font-medium"><span className="rounded-md bg-card px-2 py-0.5 text-foreground shadow-xs">Zaimportowane</span><span className="px-2 py-0.5 text-tertiary-foreground">Niezaimportowane</span></span>, <span key="c"><Code>tertiary-foreground</Code> / <Code>foreground</Code></span>],
            ['Nawigacja nieaktywna / aktywna', <span key="w" className="flex gap-3 text-[13px]"><span className="text-sidebar-foreground">Zlecenia</span><span className="rounded-md bg-accent-active px-1.5 text-sidebar-primary-foreground">Transakcje</span></span>, <span key="c"><Code>sidebar-foreground</Code> / <Code>sidebar-primary-foreground</Code></span>],
            ['Nagłówek kolumny / komórka', <span key="w" className="flex gap-3 text-[13px]"><span className="text-xs text-tertiary-foreground">Klient</span><span className="text-foreground">Jan Kolasa</span></span>, <span key="c"><Code>tertiary-foreground</Code> / <Code>foreground</Code></span>],
            ['Plakietka', <Badge key="w" variant="success" dot>Udany</Badge>, <Code key="c">success-muted-foreground</Code>],
            ['Aktywny filtr', <span key="w" className="inline-flex h-6 items-center rounded-md border border-highlight-border bg-highlight-muted px-2 text-xs font-medium text-highlight-foreground">Tylko moje</span>, <Code key="c">highlight-foreground</Code>],
            ['Menu, dropdown', <span key="w" className="text-[13px] text-popover-foreground">Mój profil</span>, <Code key="c">popover-foreground</Code>],
            ['Tooltip, toast', <span key="w" className="rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground">Pobierz raport CSV</span>, <Code key="c">primary-foreground</Code>],
          ]} />
        </Inset>
      </Section>

      <Section n="5" title="Który token kiedy">
        <Inset title="Ściąga">
          <Table head={['Sytuacja', 'Klasy']} rows={WHEN.map(([a, b]) => [a, <span key="b" className="font-mono text-xs text-secondary-foreground">{b}</span>])} />
        </Inset>
        <p className="text-[13px] text-muted-foreground">Pełna lista 93 tokenów z wartościami i kontrastem: <b className="text-foreground">Tokeny → Kolory</b>. Stany kontrolek obok siebie: <b className="text-foreground">Tokeny → Stany</b>.</p>
      </Section>

      <Section n="6" title="Zasady">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-2.5 rounded-xl border border-border bg-card p-4">
            <span className="flex items-center gap-2 text-[13px] font-semibold text-success-muted-foreground"><Check className="size-4" />Tak</span>
            {['Tylko tokeny semantyczne: bg-card, text-muted-foreground.', 'Tło i tekst z tym samym rdzeniem: bg-warning-muted + text-warning-muted-foreground.', 'Niebieski (highlight) tylko dla stanu: zaznaczenie, aktywny filtr, nieprzeczytane.', 'Główny przycisk jest czarny (primary). Jeden na widok.', 'Tabela zawsze w karcie inset: bg-muted (14 px) + bg-card (10 px).'].map(t => <p key={t} className="text-[13px] leading-5 text-secondary-foreground">{t}</p>)}
          </div>
          <div className="flex flex-col gap-2.5 rounded-xl border border-border bg-card p-4">
            <span className="flex items-center gap-2 text-[13px] font-semibold text-destructive-muted-foreground"><X className="size-4" />Nie</span>
            {['Hexy i kolory bazowe w kodzie: #727272, gray-600.', 'Przezroczystość zamiast tokenu stanu: bg-primary/90 → użyj bg-primary-hover.', 'subtle-foreground dla tekstu: ma 3.3:1, to za mało (wymagane 4.5:1).', 'Biały tekst na czerwonym: destructive to biały przycisk z czerwonym tekstem.', 'Kolorowy pasek z lewej strony karty lub wiersza: status pokazuje plakietka.'].map(t => <p key={t} className="text-[13px] leading-5 text-secondary-foreground">{t}</p>)}
          </div>
        </div>
      </Section>

      <Section n="7" title="Jak zmienić kolor">
        <ol className="flex list-decimal flex-col gap-2 pl-5 text-[14px] leading-6 text-secondary-foreground marker:text-muted-foreground">
          <li>Zmień wartość w <Code>design-system/tokens.json</Code> (format DTCG). Zwykle wystarczy kolor bazowy, np. <Code>color.gray.600</Code>, tokeny semantyczne zmienią się same.</li>
          <li>Uruchom <Code>npm run tokens</Code>. Generator odświeży <Code>globals.css</Code> dla aplikacji, Storybooka i prototypu.</li>
          <li>Wypchnij zmianę przez PR. Storybook na Vercelu przebuduje się sam, a projektant przeniesie wartość do zmiennych w Figmie (te same nazwy, z podglądem <Code>var(--token)</Code> w Dev Mode).</li>
        </ol>
      </Section>

      <Section n="8" title="Czego jeszcze nie ma">
        <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[14px] leading-6 text-secondary-foreground marker:text-muted-foreground">
          <li>Trybu ciemnego: tokeny są na niego gotowe, wartości nie są zaprojektowane.</li>
          <li>Tokenów cieni (elewacji), odstępów i typografii: to kolejne etapy.</li>
          <li>Kolejnych komponentów: Select, Dropdown Menu, Command (⌘K), Sidebar, Toast.</li>
        </ul>
      </Section>
    </div>
  )
}
