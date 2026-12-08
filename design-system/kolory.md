# Kolory MS DOS

Źródło prawdy: [`tokens.json`](tokens.json) (format DTCG). Nazwy semantyczne pochodzą z shadcn/ui; tam, gdzie shadcn nie ma odpowiednika, rozszerzenia trzymają jego konwencję: `nazwa`, `nazwa-foreground`, `nazwa-muted`, `nazwa-hover`.

Zasada dla zespołu: w komponentach używamy wyłącznie tokenów semantycznych. Prymitywy (`gray.150`, `blue.500`) są tylko po to, żeby semantyka miała z czego brać.

## Tokeny semantyczne

### Powierzchnie

| Token | Wartość | Rola | W prototypie |
|---|---|---|---|
| `--background` | `gray.50` #F9F9F9 | tło aplikacji i panelu nawigacji | --app-bg |
| `--foreground` | `gray.950` #222222 | tytuły, treść, komórki, tekst w polach | --t-strong, --t |
| `--card` | `gray.0` #FFFFFF | karta treści, wewnętrzna karta inset | --surface |
| `--card-foreground` | `gray.950` #222222 | tekst na karcie | --t-strong |
| `--popover` | `gray.0` #FFFFFF | menu, dropdowny, dialogi, szuflady | --surface |
| `--popover-foreground` | `gray.950` #222222 | tekst w menu | --t-strong |
| `--muted` | `gray.75` #F7F7F8 | zagłębione tło, zewnętrzna ramka karty inset | --sunken, --inset-bg |
| `--muted-foreground` | `gray.600` #727272 | meta, opisy, etykiety sekcji, placeholdery (min. 4.5:1) | --t-4, --t-5 w tekstach |
| `--border` | `gray.200` #EEEFF2 | linie podziału, obwódki tabel | --divider, --inset-ring |
| `--input` | rgba(0,0,0,.10) | obwódka pól formularza | rgba(0,0,0,.1) w .input |
| `--input-strong` ✚ | `gray.400` #C9CDD6 | obwódka checkboxa i radia | #C9CDD6, rgba(0,0,0,.2), rgba(0,0,0,.22) |
| `--badge` ✚ | `gray.300` #EAEAED | licznik przy tytule, w zakładkach | --count-bg, #E4E5E9 |

### Tekst (stopnie)

| Token | Wartość | Rola | W prototypie |
|---|---|---|---|
| `--tertiary-foreground` ✚ | `gray.700` #666666 | nieaktywna nawigacja, etykiety paska narzędzi, daty | --t-3 |
| `--subtle-foreground` ✚ | `gray.550` #8A8A8A | tylko ikony, strzałki i kursory, nigdy tekst (min. 3:1) | --t-5 przy ikonach |
| `--disabled-foreground` ✚ | `gray.500` #C4C4C4 | wyłączone pozycje | --t-off |

### Przyciski i interakcje

| Token | Wartość | Rola | W prototypie |
|---|---|---|---|
| `--primary` | `gray.975` #1A1A1A | główny przycisk, toast, tooltip, pasek zaznaczenia | --primary |
| `--primary-foreground` | `gray.0` #FFFFFF | tekst na primary | #fff |
| `--primary-hover` ✚ | `gray.1000` #000000 | hover głównego przycisku | --primary-hover |
| `--secondary` | `gray.100` #F4F4F5 | chipy, tło pozycji menu po najechaniu | --chip |
| `--secondary-foreground` | `gray.800` #555555 | tekst chipów | --t-2 |
| `--outline-hover` ✚ | `gray.25` #FAFAFA | hover przycisku outline, pigułek filtrów, wierszy tabeli | #FAFAFA, --row-hover |
| `--accent` | `gray.150` #F1F1F1 | hover przycisku ghost, ikon, nawigacji | --hover, #EFEFEF |
| `--accent-foreground` | `gray.950` #222222 | tekst i ikona po najechaniu | --t |
| `--accent-active` ✚ | `gray.250` #EDEDED | element wybrany, menu użytkownika po najechaniu | --selected |
| `--ring` | `blue.500` #2F7BF6 | obrys focusu (2 px) | --focus |
| `--ring-halo` ✚ | `blue.500` #2F7BF6 / 15% | poświata pola z focusem (4 px) | rgba(75,123,245,.14), .16 |
| `--ring-inverse` ✚ | `blue.300` #8EAEFF | focus na ciemnym tle | #8EAEFF |
| `--scrim` ✚ | rgba(17,17,17,.14) | przyciemnienie pod dialogiem i szufladą | --scrim |

### Zaznaczenie (akcent niebieski)

| Token | Wartość | Rola | W prototypie |
|---|---|---|---|
| `--highlight` ✚ | `blue.500` #2F7BF6 | zaznaczone wiersze, aktywne filtry, nieprzeczytane | --accent |
| `--highlight-foreground` ✚ | `blue.600` #1D4FB8 | tekst aktywnego filtra | --accent-text |
| `--highlight-muted` ✚ | `blue.50` #F3F7FF | tło aktywnego filtra i zaznaczenia | --accent-wash |
| `--highlight-muted-hover` ✚ | `blue.100` #EAF0FE | hover aktywnego filtra | --accent-wash-2 |
| `--highlight-border` ✚ | `blue.500` #2F7BF6 / 28% | obwódka aktywnego filtra | rgba(47,123,246,.18 / .2 / .22 / .28) |

### Statusy

| Token | Wartość | Rola | W prototypie |
|---|---|---|---|
| `--destructive` | `red.500` #E5484D | błąd, usuń, kropka statusu | --danger |
| `--destructive-muted` ✚ | `red.50` #FDECEC | tło statusu błędu, po terminie | --danger-bg |
| `--destructive-muted-foreground` ✚ | `red.700` #B4232A | tekst statusu błędu, przycisk usuń | --danger-fg, #A12A2F |
| `--destructive-halo` ✚ | `red.500` #E5484D / 12% | poświata pola z błędem | rgba(229,72,77,.1 / .12) |
| `--destructive-inverse` ✚ | `red.300` #FF9A9D | usuń na ciemnym pasku | #FF9A9D |
| `--destructive-inverse-hover` ✚ | `red.200` #FFB3B5 | usuń na ciemnym pasku, hover | #FFB3B5 |
| `--success` ✚ | `green.500` #1FB34A | sukces, kupno, kropka statusu | --ok |
| `--success-muted` ✚ | `green.50` #E5F6E9 | tło statusu sukcesu | --ok-bg, #E3F5E7 |
| `--success-muted-foreground` ✚ | `green.700` #12702C | tekst statusu sukcesu | --ok-fg, #1D6532 |
| `--success-inverse` ✚ | `green.300` #7CDB98 | ikona sukcesu w toaście | #7CDB98 |
| `--warning` ✚ | `amber.500` #E08A00 | ostrzeżenie, kropka statusu | --warn, #F4A300 |
| `--warning-muted` ✚ | `amber.50` #FFF4E0 | tło ostrzeżenia, termin dziś | --warn-bg, #FFF3DC |
| `--warning-muted-foreground` ✚ | `amber.700` #8A5300 | tekst ostrzeżenia | --warn-fg |
| `--info` ✚ | `blue.500` #2F7BF6 | informacja, kropka statusu | #4B7BF5 |
| `--info-muted` ✚ | `blue.100` #EAF0FE | tło informacji | --info-bg, #EAF0FE |
| `--info-muted-foreground` ✚ | `blue.700` #2A4BA0 | tekst informacji | --info-fg |

### Ciemne powierzchnie (toast, pasek zaznaczenia)

| Token | Wartość | Rola | W prototypie |
|---|---|---|---|
| `--primary-muted-foreground` ✚ | `gray.0` #FFFFFF / 64% | drugorzędny tekst i ikony na ciemnym tle | rgba(255,255,255,.6 / .62 / .72) |
| `--primary-accent` ✚ | `gray.0` #FFFFFF / 12% | hover przycisku na ciemnym tle | rgba(255,255,255,.1 / .12) |
| `--primary-accent-active` ✚ | `gray.0` #FFFFFF / 20% | przycisk na ciemnym tle po najechaniu (toast) | rgba(255,255,255,.2) |
| `--primary-border` ✚ | `gray.0` #FFFFFF / 16% | separator na ciemnym tle | rgba(255,255,255,.16) |

### Nawigacja (sidebar)

| Token | Wartość | Rola | W prototypie |
|---|---|---|---|
| `--sidebar` | `gray.50` #F9F9F9 | tło szyny i panelu | --app-bg |
| `--sidebar-foreground` | `gray.700` #666666 | nieaktywne pozycje | --t-3 |
| `--sidebar-primary` | `gray.0` #FFFFFF | aktywna pozycja szyny (biały kafelek) | --surface |
| `--sidebar-primary-foreground` | `gray.950` #222222 | tekst aktywnej pozycji | --t-strong |
| `--sidebar-accent` | `gray.150` #F1F1F1 | hover pozycji | --hover |
| `--sidebar-accent-foreground` | `gray.950` #222222 | tekst po najechaniu | --t |
| `--sidebar-border` | `gray.200` #EEEFF2 | linie w panelu | --divider |
| `--sidebar-ring` | `blue.500` #2F7BF6 | focus w nawigacji | --focus |

### Wykresy

| Token | Wartość | Rola | W prototypie |
|---|---|---|---|
| `--chart-1` | `blue.500` #2F7BF6 | seria 1 |  |
| `--chart-2` | `green.500` #1FB34A | seria 2 |  |
| `--chart-3` | `amber.500` #E08A00 | seria 3 |  |
| `--chart-4` | `violet.500` #8B5CF6 | seria 4 |  |
| `--chart-5` | `red.500` #E5484D | seria 5 |  |

### Tagi i awatary

| Token | Wartość | Rola | W prototypie |
|---|---|---|---|
| `--tag-blue` ✚ | `blue.100` #EAF0FE | tag: nowy formularz, rynek GPW, termin jutro | #EAF0FE |
| `--tag-blue-foreground` ✚ | `blue.700` #2A4BA0 |  | #2A4BA0 |
| `--tag-green` ✚ | `green.50` #E5F6E9 | tag: przydział, kupno | #E3F5E7 |
| `--tag-green-foreground` ✚ | `green.700` #12702C |  | #1D6532 |
| `--tag-amber` ✚ | `amber.50` #FFF4E0 | tag: transakcja, rynek Catalyst, termin dziś | #FFF3DC |
| `--tag-amber-foreground` ✚ | `amber.700` #8A5300 |  | #8A5300 |
| `--tag-red` ✚ | `red.50` #FDECEC | tag: sprzedaż, po terminie | #FDECEC |
| `--tag-red-foreground` ✚ | `red.700` #B4232A |  | #A12A2F |
| `--tag-violet` ✚ | `violet.50` #F1ECFE | tag: zapis na emisję, rynek OTC | #F1ECFE |
| `--tag-violet-foreground` ✚ | `violet.700` #5B3DC8 |  | #5B3DC8 |
| `--tag-blue-accent` ✚ | `blue.500` #2F7BF6 | kropka tagu | #4B7BF5 |
| `--tag-green-accent` ✚ | `green.500` #1FB34A | kropka i ikona tagu | #1FB34A |
| `--tag-amber-accent` ✚ | `amber.500` #E08A00 | kropka tagu | #F4A300 |
| `--tag-red-accent` ✚ | `red.500` #E5484D | ikona tagu | #E5484D |
| `--tag-violet-accent` ✚ | `violet.500` #8B5CF6 | kropka tagu | #8B5CF6 |
| `--avatar-1` ✚ | `orange.50` #FDE4D6 | awatar 1, tekst: orange.700 | .av-c0 |
| `--avatar-2` ✚ | `blue.200` #DCE6FE | awatar 2, tekst: blue.700 | .av-c1 |
| `--avatar-3` ✚ | `green.50` #E5F6E9 | awatar 3, tekst: green.700 | .av-c2 |
| `--avatar-4` ✚ | `purple.50` #EFE3FA | awatar 4, tekst: purple.700 | .av-c3 |
| `--avatar-5` ✚ | `pink.50` #FBE4EE | awatar 5, tekst: pink.700 | .av-c4 |
| `--avatar-6` ✚ | `teal.50` #E6F2F5 | awatar 6, tekst: teal.700 | .av-c5 |
| `--avatar-1-foreground` ✚ | `orange.700` #8A3F17 |  | #8A3F17 |
| `--avatar-2-foreground` ✚ | `blue.700` #2A4BA0 |  | #2A4BA0 |
| `--avatar-3-foreground` ✚ | `green.700` #12702C |  | #1D6532 |
| `--avatar-4-foreground` ✚ | `purple.700` #62299A |  | #62299A |
| `--avatar-5-foreground` ✚ | `pink.700` #8C2152 |  | #8C2152 |
| `--avatar-6-foreground` ✚ | `teal.700` #1D5866 |  | #1D5866 |

✚ rozszerzenie poza standardowym zestawem shadcn.

## Prymitywy

**gray**

| Stopień | Wartość | Skąd | Scalone |
|---|---|---|---|
| `gray.0` | #FFFFFF | --surface, #fff |  |
| `gray.25` | #FAFAFA | hover przycisku outline, pigułek, wierszy | #FAFAFB |
| `gray.50` | #F9F9F9 | --app-bg |  |
| `gray.75` | #F7F7F8 | --sunken, tło karty inset | #F6F6F7, #F7F7F9 |
| `gray.100` | #F4F4F5 | --chip |  |
| `gray.150` | #F1F1F1 | --hover | #EFEFEF, #F1F1F3 |
| `gray.200` | #EEEFF2 | --divider | #ECECEF |
| `gray.250` | #EDEDED | --selected |  |
| `gray.300` | #EAEAED | --count-bg | #E4E5E9 |
| `gray.400` | #C9CDD6 | obwódka checkboxa, kropka separatora |  |
| `gray.500` | #C4C4C4 | --t-off | #D6D6D9 |
| `gray.550` | #8A8A8A | --t-4 (dawniej tekst), teraz tylko ikony | #9A9A9A, #A3A3A3 |
| `gray.600` | #727272 | tekst drugorzędny, przyciemniony do AA |  |
| `gray.700` | #666666 | nawigacja, etykiety, przyciemnione do AA | #777777 |
| `gray.800` | #555555 | --t-2 |  |
| `gray.950` | #222222 | --t-strong, --t | #333333, #343434 |
| `gray.975` | #1A1A1A | --primary, toast, pasek zaznaczenia, tooltip |  |
| `gray.1000` | #000000 | --primary-hover |  |

**blue**

| Stopień | Wartość | Skąd | Scalone |
|---|---|---|---|
| `blue.50` | #F3F7FF | --accent-wash | #FBFCFF |
| `blue.100` | #EAF0FE | tła tagów info | #EBF2FF, #EEF2FE |
| `blue.200` | #DCE6FE | awatar niebieski |  |
| `blue.300` | #8EAEFF | focus na ciemnym tle |  |
| `blue.500` | #2F7BF6 | --accent, --focus | #4B7BF5 |
| `blue.600` | #1D4FB8 | --accent-text |  |
| `blue.700` | #2A4BA0 | --info-fg |  |

**green**

| Stopień | Wartość | Skąd | Scalone |
|---|---|---|---|
| `green.50` | #E5F6E9 | --ok-bg | #E3F5E7 |
| `green.300` | #7CDB98 | ikona sukcesu w toaście |  |
| `green.500` | #1FB34A | --ok |  |
| `green.700` | #12702C | --ok-fg | #1D6532 |

**amber**

| Stopień | Wartość | Skąd | Scalone |
|---|---|---|---|
| `amber.50` | #FFF4E0 | --warn-bg | #FFF3DC |
| `amber.500` | #E08A00 | --warn | #F4A300 |
| `amber.700` | #8A5300 | --warn-fg |  |

**red**

| Stopień | Wartość | Skąd | Scalone |
|---|---|---|---|
| `red.50` | #FDECEC | --danger-bg |  |
| `red.200` | #FFB3B5 | usuń na ciemnym pasku, hover |  |
| `red.300` | #FF9A9D | usuń na ciemnym pasku |  |
| `red.500` | #E5484D | --danger |  |
| `red.700` | #B4232A | --danger-fg | #A12A2F |

**violet**

| Stopień | Wartość | Skąd | Scalone |
|---|---|---|---|
| `violet.50` | #F1ECFE | tag „Zapis na emisję”, rynek OTC |  |
| `violet.500` | #8B5CF6 | --violet, kropka OTC |  |
| `violet.700` | #5B3DC8 | tekst tagu fioletowego |  |

**orange**

| Stopień | Wartość | Skąd | Scalone |
|---|---|---|---|
| `orange.50` | #FDE4D6 | awatar |  |
| `orange.700` | #8A3F17 | awatar |  |

**purple**

| Stopień | Wartość | Skąd | Scalone |
|---|---|---|---|
| `purple.50` | #EFE3FA | awatar |  |
| `purple.700` | #62299A | awatar |  |

**pink**

| Stopień | Wartość | Skąd | Scalone |
|---|---|---|---|
| `pink.50` | #FBE4EE | awatar |  |
| `pink.700` | #8C2152 | awatar |  |

**teal**

| Stopień | Wartość | Skąd | Scalone |
|---|---|---|---|
| `teal.50` | #E6F2F5 | awatar |  |
| `teal.700` | #1D5866 | awatar |  |

## Kontrast (WCAG 2.2: tekst 4.5:1, ikony i elementy interfejsu 3:1)

| Token | na `card` #FFF | na `background` #F9F9F9 |
|---|---|---|
| `--foreground` | 15.91 ✓ | 15.11 ✓ |
| `--tertiary-foreground` | 5.74 ✓ | 5.45 ✓ |
| `--secondary-foreground` | 7.46 ✓ | 7.08 ✓ |
| `--sidebar-foreground` | 5.74 ✓ | 5.45 ✓ |
| `--muted-foreground` | 4.81 ✓ | 4.57 ✓ |
| `--disabled-foreground` | 1.74, WCAG zwalnia elementy wyłączone | 1.66 |
| `--highlight-foreground` | 7.34 ✓ | 6.97 ✓ |
| `--destructive-muted-foreground` | 6.53 ✓ | 6.21 ✓ |
| `--success-muted-foreground` | 6.21 ✓ | 5.90 ✓ |
| `--warning-muted-foreground` | 6.33 ✓ | 6.01 ✓ |
| `--info-muted-foreground` | 8.04 ✓ | 7.63 ✓ |
| `--subtle-foreground` (ikony) | 3.45 ✓ 3:1 | 3.28 ✓ 3:1 |
