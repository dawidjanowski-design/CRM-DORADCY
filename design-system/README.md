# Design system MS DOS: kolory

Pakiet tokenów kolorów dla shadcn/ui z Tailwindem v4. Ten sam zestaw jest w Figmie (plik ERP-UI, kolekcje **Primitives** i **MS DOS · kolory**) i w prototypie.

## Co jest w środku

| Plik | Do czego |
|---|---|
| [`tokens.json`](tokens.json) | **Źródło prawdy.** Format DTCG (W3C). 48 kolorów bazowych (`color`) i 93 tokeny semantyczne (`semantic`) z nazwami shadcn. |
| [`dist/globals.css`](dist/globals.css) | Gotowy `globals.css` dla shadcn/ui + Tailwind v4. Wygenerowany, nie edytuj ręcznie. |
| [`build.mjs`](build.mjs) | Generator: z `tokens.json` robi `dist/globals.css` i CSS prototypu. Bez zależności, sam Node. |
| [`kolory.md`](kolory.md) | Mapa: rola każdego tokenu, co zastąpił w prototypie, tabela kontrastu WCAG. |

## Jak podpiąć w projekcie

1. Skopiuj `dist/globals.css` do projektu w miejsce `app/globals.css` (albo `src/index.css`). Plik importuje `tailwindcss` i `tw-animate-css`, tak jak domyślny szablon shadcn.
2. W `components.json` zostaw `"cssVariables": true`. Ścieżka `tailwind.css` ma wskazywać ten plik.
3. Font: [Inter](https://rsms.me/inter/) (teksty) i JetBrains Mono (kody techniczne, np. szczegóły błędów). `--font-sans` i `--font-mono` są już ustawione w `@theme`.

Komponenty shadcn działają od razu, bo nazwy są 1:1: `background`, `foreground`, `card`, `popover`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`, `chart-1…5`, `sidebar-*`.

Każdy token jest też klasą Tailwinda, np. `bg-success-muted`, `text-highlight-foreground`, `border-input-strong`, `ring-ring/50`. Sprawdzone na Tailwind 4.1.

## Zasady

- **W komponentach tylko tokeny semantyczne.** Nigdy hex, nigdy `gray-600` czy `blue-500`. Kolory bazowe są tylko po to, żeby tokeny semantyczne miały z czego brać.
- **Para tło + tekst.** Tło `x` idzie z tekstem `x-foreground`, a tło `x-muted` z tekstem `x-muted-foreground`. Inne pary nie mają sprawdzonego kontrastu.
- **Stopnie tekstu**, od najmocniejszego: `foreground` → `secondary-foreground` → `tertiary-foreground` → `muted-foreground`. Wszystkie mają co najmniej 4.5:1 na `card` i na `background`.
- **`subtle-foreground` tylko dla ikon**, strzałek i kursorów. Ma 3.28:1, czyli za mało dla tekstu (próg dla tekstu to 4.5:1, dla ikon 3:1).
- **`disabled-foreground`** tylko dla elementów wyłączonych. WCAG ich nie obejmuje.
- **Akcent niebieski (`highlight`) oznacza stan, nie markę:** zaznaczenie, aktywny filtr, nieprzeczytane. Główne przyciski są czarne (`primary`).

## Stany interakcji

| Element | Spoczynek | Hover | Aktywny / wybrany | Focus |
|---|---|---|---|---|
| Przycisk główny | `primary` | `primary-hover` | wciśnięcie: `scale: .96` | `ring` 2 px, odsunięty o 2 px |
| Przycisk outline, pigułka filtra, wiersz tabeli | `card` + `input` | `outline-hover` | wiersz zaznaczony: `highlight-muted` | `ring` |
| Przycisk ghost, nawigacja, ikona | przezroczysty | `accent` + `accent-foreground` | `accent-active` | `ring` |
| Aktywny filtr | `highlight-muted` + `highlight-border` | `highlight-muted-hover` | | `ring` |
| Pole formularza | `card` + obwódka `input` | | | obwódka `ring` + poświata `ring-halo` 4 px |
| Pole z błędem | obwódka `destructive` | | | poświata `destructive-halo` |
| Ciemny pasek (toast, zaznaczenie) | `primary` + `primary-muted-foreground` | `primary-accent` | `primary-accent-active` | `ring-inverse` |

Wyłączone kontrolki: `opacity: .45`, bez hovera.

## Rozszerzenia poza standardowym shadcn (62)

Te tokeny trzymają konwencję shadcn (`nazwa`, `nazwa-foreground`, `nazwa-muted`, `nazwa-hover`), ale nie ma ich w domyślnym szablonie. `dist/globals.css` już je definiuje.

- **Powierzchnie:** `input-strong` (obwódka checkboxa), `badge` (licznik)
- **Tekst:** `tertiary-foreground`, `subtle-foreground` (ikony), `disabled-foreground`
- **Interakcje:** `primary-hover`, `outline-hover`, `accent-active`, `ring-halo`, `ring-inverse`, `scrim`
- **Zaznaczenie:** `highlight`, `highlight-foreground`, `highlight-muted`, `highlight-muted-hover`, `highlight-border`
- **Statusy:** `success`, `warning`, `info` i `destructive`, każdy z wariantami `-muted` (tło) i `-muted-foreground` (tekst). Do tego `destructive-halo`, `destructive-inverse(-hover)` i `success-inverse` na ciemne tło.
- **Ciemne powierzchnie:** `primary-muted-foreground`, `primary-accent`, `primary-accent-active`, `primary-border`
- **Tagi:** `tag-{blue,green,amber,red,violet}` z `-foreground` (tekst) i `-accent` (kropka lub ikona)
- **Awatary:** `avatar-1…6` z `-foreground`

Pełna lista z rolą każdego tokenu jest w [`kolory.md`](kolory.md) i w polu `$description` w `tokens.json`.

## Jak zmienić kolor

1. Zmień wartość w `tokens.json`. Zwykle zmieniasz kolor bazowy (`color.gray.600`), a tokeny semantyczne, które go używają, zmienią się same.
2. Uruchom `npm run tokens` (czyli `node design-system/build.mjs`). Powstaje nowy `dist/globals.css` i CSS prototypu.
3. Zmianę wpuszczamy przez PR, a projektant przenosi ją do zmiennych w Figmie. Nazwy zmiennych w Figmie mają składnię CSS (`var(--muted-foreground)`), więc w Dev Mode widać dokładnie tę zmienną.

Przezroczystości są zapisane jako hex z kanałem alfa, np. `ring-halo: #2F7BF626`. To `#2F7BF6` przy 15%. Kolor bazowy jest w `$extensions.ms.alphaOf`.

## Czego jeszcze nie ma

- **Tryb ciemny.** Tokeny są gotowe na drugi tryb (blok `.dark`), ale wartości nie są zaprojektowane.
- **Cienie (elewacja), odstępy i typografia.** To kolejne etapy design systemu. Na razie są w `src/styles/tokens.css` prototypu.
