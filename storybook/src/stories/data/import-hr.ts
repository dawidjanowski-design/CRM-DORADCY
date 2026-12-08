// Dane przykładowe ekranów „Import z HR” (te same co w Figmie, plik ERP-UI, sekcja „Import z HR”). Fikcyjne.

export type ImportRun = { date: string; status: 'Udany' | 'Błąd'; added: string; changed: string; removed: string; rejected: string; time: string; note?: string }
export const HISTORY: ImportRun[] = [
  { date: 'Wt, 8 gru 2026', status: 'Udany', added: '6', changed: '14', removed: '2', rejected: '3', time: '1 min 42 s', note: '3 wiersze odrzucone' },
  { date: 'Pn, 7 gru 2026', status: 'Udany', added: '2', changed: '9', removed: '0', rejected: '0', time: '1 min 38 s' },
  { date: 'Nd, 6 gru 2026', status: 'Udany', added: '0', changed: '1', removed: '0', rejected: '0', time: '1 min 21 s' },
  { date: 'Sb, 5 gru 2026', status: 'Udany', added: '0', changed: '0', removed: '0', rejected: '0', time: '1 min 19 s' },
  { date: 'Pt, 4 gru 2026', status: 'Udany', added: '11', changed: '23', removed: '1', rejected: '1', time: '1 min 55 s', note: '1 wiersz odrzucony' },
  { date: 'Czw, 3 gru 2026', status: 'Błąd', added: '–', changed: '–', removed: '–', rejected: '–', time: '12 s', note: 'Plik eksportu z Optimy nie dotarł' },
  { date: 'Śr, 2 gru 2026', status: 'Udany', added: '3', changed: '12', removed: '4', rejected: '0', time: '1 min 40 s' },
  { date: 'Wt, 1 gru 2026', status: 'Udany', added: '4', changed: '7', removed: '0', rejected: '2', time: '1 min 37 s', note: '2 wiersze odrzucone' },
  { date: 'Pn, 30 lis 2026', status: 'Udany', added: '1', changed: '5', removed: '0', rejected: '0', time: '1 min 36 s' },
]

export const SUMMARY = [
  { label: 'Wierszy w pliku', value: '1 248' }, { label: 'Dodani', value: '6' }, { label: 'Zmienieni', value: '14' },
  { label: 'Usunięci (dezaktywowani)', value: '2' }, { label: 'Odrzuceni', value: '3', tone: 'destructive' as const },
]

export type Op = 'Dodany' | 'Zmieniony' | 'Usunięty' | 'Bez zmian'
export type Row = { id: string; name: string; initials: string; tone: number; title: string; dept: string; email: string; since: string; op: Op; fields: string }
export const IMPORTED: Row[] = [
  { id: '004218', name: 'Karolina Mazur', initials: 'KM', tone: 1, title: 'Doradca klienta', dept: 'POK Kraków', email: 'k.mazur@ms-dm.pl', since: '1 gru 2026', op: 'Dodany', fields: 'Nowy pracownik' },
  { id: '004219', name: 'Bartosz Wróbel', initials: 'BW', tone: 2, title: 'Analityk ryzyka', dept: 'Compliance', email: 'b.wrobel@ms-dm.pl', since: '1 gru 2026', op: 'Dodany', fields: 'Nowy pracownik' },
  { id: '004220', name: 'Natalia Krupa', initials: 'NK', tone: 3, title: 'Specjalista ds. emisji', dept: 'Emisje', email: 'n.krupa@ms-dm.pl', since: '7 gru 2026', op: 'Dodany', fields: 'Nowy pracownik' },
  { id: '003870', name: 'Michał Sobczak', initials: 'MS', tone: 4, title: 'Starszy doradca klienta', dept: 'POK Warszawa', email: 'm.sobczak@ms-dm.pl', since: '3 mar 2021', op: 'Zmieniony', fields: 'Stanowisko, przełożony' },
  { id: '002145', name: 'Joanna Pawlak', initials: 'JP', tone: 1, title: 'Kierownik POK', dept: 'POK Gdańsk', email: 'j.pawlak@ms-dm.pl', since: '15 wrz 2018', op: 'Zmieniony', fields: 'Telefon służbowy' },
  { id: '003311', name: 'Rafał Górski', initials: 'RG', tone: 2, title: 'Makler', dept: 'Rynki', email: 'r.gorski@ms-dm.pl', since: '2 lis 2020', op: 'Zmieniony', fields: 'Dział, stanowisko' },
  { id: '001982', name: 'Ewelina Kubiak', initials: 'EK', tone: 3, title: 'Księgowa', dept: 'Finanse', email: 'e.kubiak@ms-dm.pl', since: '8 sty 2017', op: 'Usunięty', fields: 'Dezaktywowany w Optimie' },
  { id: '003507', name: 'Paweł Zając', initials: 'PZ', tone: 4, title: 'Doradca klienta', dept: 'POK Łódź', email: 'p.zajac@ms-dm.pl', since: '19 maj 2022', op: 'Usunięty', fields: 'Dezaktywowany w Optimie' },
  { id: '000417', name: 'Marta Wilczek', initials: 'MW', tone: 2, title: 'Doradca klienta', dept: 'POK Kraków', email: 'm.wilczek@ms-dm.pl', since: '4 kwi 2016', op: 'Bez zmian', fields: '—' },
  { id: '000533', name: 'Tomasz Rybak', initials: 'TR', tone: 1, title: 'Kierownik zespołu IT', dept: 'IT', email: 't.rybak@ms-dm.pl', since: '12 cze 2016', op: 'Bez zmian', fields: '—' },
]
export const OP_VARIANT = { 'Dodany': 'success', 'Zmieniony': 'info', 'Usunięty': 'destructive', 'Bez zmian': 'default' } as const

export const REJECTED = [
  { id: '004221', line: '1 187', name: 'Adam Lis', reason: 'Brak adresu e-mail', hint: 'Uzupełnij służbowy e-mail w kartotece pracownika.', field: 'email', value: '(puste)' },
  { id: '003995', line: '1 203', name: 'Kinga Duda', reason: 'Nieznany kod działu', hint: 'Dział D-017 nie istnieje w MS DOS. Sprawdź kod lub dodaj dział.', field: 'kod_dzialu', value: 'D-017' },
  { id: '002877', line: '1 231', name: 'Piotr Nowicki', reason: 'Zduplikowane ID Optima', hint: 'To samo ID występuje w wierszach 1 231 i 1 232.', field: 'id_pracownika', value: '002877' },
]

export const DETAIL = {
  name: 'Michał Sobczak', initials: 'MS', tone: 4, meta: 'ID Optima 003870 · wiersz 412 w pliku',
  changes: [['Stanowisko', 'Doradca klienta', 'Starszy doradca klienta'], ['Przełożony', 'Joanna Pawlak', 'Agnieszka Lis']],
  fields: [['ID Optima', '003870'], ['Imię i nazwisko', 'Michał Sobczak'], ['E-mail służbowy', 'm.sobczak@ms-dm.pl'], ['Telefon służbowy', '+48 22 410 37 15'], ['Stanowisko', 'Starszy doradca klienta'], ['Dział', 'POK Warszawa'], ['Przełożony', 'Agnieszka Lis'], ['Data zatrudnienia', '3 marca 2021'], ['Forma zatrudnienia', 'Umowa o pracę']],
}
