// Import z HR (Optima): dane przykładowe, te same co w Figmie (sekcja „Import z HR”) i w Storybooku. Fikcyjne.
// Trasy: #/import-hr (historia), #/import-hr/<id> (szczegóły), ?tab=bledy, ?wiersz=<ID Optima>, ?widok=ograniczony

export type Run = { id: string; date: string; long: string; time: string; status: 'ok' | 'error'; added: number; changed: number; removed: number; rejected: number; inFile: number; file: string; duration: string; note?: string }

export const RUNS: Run[] = [
  { id: '2026-12-08', date: 'Wt, 8 gru 2026', long: 'Wtorek, 8 grudnia 2026', time: '02:00', status: 'ok', added: 6, changed: 14, removed: 2, rejected: 3, inFile: 1248, file: 'hr_export_20261208.csv', duration: '1 min 42 s', note: '3 wiersze odrzucone' },
  { id: '2026-12-07', date: 'Pn, 7 gru 2026', long: 'Poniedziałek, 7 grudnia 2026', time: '02:00', status: 'ok', added: 2, changed: 9, removed: 0, rejected: 0, inFile: 1244, file: 'hr_export_20261207.csv', duration: '1 min 38 s' },
  { id: '2026-12-06', date: 'Nd, 6 gru 2026', long: 'Niedziela, 6 grudnia 2026', time: '02:00', status: 'ok', added: 0, changed: 1, removed: 0, rejected: 0, inFile: 1242, file: 'hr_export_20261206.csv', duration: '1 min 21 s' },
  { id: '2026-12-05', date: 'Sb, 5 gru 2026', long: 'Sobota, 5 grudnia 2026', time: '02:00', status: 'ok', added: 0, changed: 0, removed: 0, rejected: 0, inFile: 1242, file: 'hr_export_20261205.csv', duration: '1 min 19 s' },
  { id: '2026-12-04', date: 'Pt, 4 gru 2026', long: 'Piątek, 4 grudnia 2026', time: '02:00', status: 'ok', added: 11, changed: 23, removed: 1, rejected: 1, inFile: 1243, file: 'hr_export_20261204.csv', duration: '1 min 55 s', note: '1 wiersz odrzucony' },
  { id: '2026-12-03', date: 'Czw, 3 gru 2026', long: 'Czwartek, 3 grudnia 2026', time: '02:00', status: 'error', added: 0, changed: 0, removed: 0, rejected: 0, inFile: 0, file: 'hr_export_20261203.csv', duration: '12 s', note: 'Plik eksportu z Optimy nie dotarł' },
  { id: '2026-12-02', date: 'Śr, 2 gru 2026', long: 'Środa, 2 grudnia 2026', time: '02:00', status: 'ok', added: 3, changed: 12, removed: 4, rejected: 0, inFile: 1233, file: 'hr_export_20261202.csv', duration: '1 min 40 s' },
  { id: '2026-12-01', date: 'Wt, 1 gru 2026', long: 'Wtorek, 1 grudnia 2026', time: '02:00', status: 'ok', added: 4, changed: 7, removed: 0, rejected: 2, inFile: 1236, file: 'hr_export_20261201.csv', duration: '1 min 37 s', note: '2 wiersze odrzucone' },
  { id: '2026-11-30', date: 'Pn, 30 lis 2026', long: 'Poniedziałek, 30 listopada 2026', time: '02:00', status: 'ok', added: 1, changed: 5, removed: 0, rejected: 0, inFile: 1232, file: 'hr_export_20261130.csv', duration: '1 min 36 s' },
]

export type Op = 'Dodany' | 'Zmieniony' | 'Usunięty' | 'Bez zmian'
export const OP_TONE = { 'Dodany': 'ok', 'Zmieniony': 'info', 'Usunięty': 'danger', 'Bez zmian': 'plain' } as const

export type Row = {
  id: string; line: number; name: string; initials: string; color: number; title: string; dept: string; email: string; phone: string
  boss: string; since: string; contract: string; op: Op; fields: string; changes?: [string, string, string][]
}
export const ROWS: Row[] = [
  { id: '004218', line: 1241, name: 'Karolina Mazur', initials: 'KM', color: 0, title: 'Doradca klienta', dept: 'POK Kraków', email: 'k.mazur@ms-dm.pl', phone: '+48 12 410 22 18', boss: 'Joanna Pawlak', since: '1 gru 2026', contract: 'Umowa o pracę', op: 'Dodany', fields: 'Nowy pracownik' },
  { id: '004219', line: 1242, name: 'Bartosz Wróbel', initials: 'BW', color: 1, title: 'Analityk ryzyka', dept: 'Compliance', email: 'b.wrobel@ms-dm.pl', phone: '+48 22 410 31 07', boss: 'Ewa Kamińska', since: '1 gru 2026', contract: 'Umowa o pracę', op: 'Dodany', fields: 'Nowy pracownik' },
  { id: '004220', line: 1243, name: 'Natalia Krupa', initials: 'NK', color: 2, title: 'Specjalista ds. emisji', dept: 'Emisje', email: 'n.krupa@ms-dm.pl', phone: '+48 22 410 35 60', boss: 'Tomasz Lewandowski', since: '7 gru 2026', contract: 'B2B', op: 'Dodany', fields: 'Nowy pracownik' },
  { id: '003870', line: 412, name: 'Michał Sobczak', initials: 'MS', color: 3, title: 'Starszy doradca klienta', dept: 'POK Warszawa', email: 'm.sobczak@ms-dm.pl', phone: '+48 22 410 37 15', boss: 'Agnieszka Lis', since: '3 mar 2021', contract: 'Umowa o pracę', op: 'Zmieniony', fields: 'Stanowisko, przełożony',
    changes: [['Stanowisko', 'Doradca klienta', 'Starszy doradca klienta'], ['Przełożony', 'Joanna Pawlak', 'Agnieszka Lis']] },
  { id: '002145', line: 208, name: 'Joanna Pawlak', initials: 'JP', color: 0, title: 'Kierownik POK', dept: 'POK Gdańsk', email: 'j.pawlak@ms-dm.pl', phone: '+48 58 410 11 02', boss: 'Krzysztof Dąbrowski', since: '15 wrz 2018', contract: 'Umowa o pracę', op: 'Zmieniony', fields: 'Telefon służbowy',
    changes: [['Telefon służbowy', '+48 58 410 11 00', '+48 58 410 11 02']] },
  { id: '003311', line: 351, name: 'Rafał Górski', initials: 'RG', color: 1, title: 'Makler', dept: 'Rynki', email: 'r.gorski@ms-dm.pl', phone: '+48 22 410 44 19', boss: 'Piotr Nowak', since: '2 lis 2020', contract: 'Umowa o pracę', op: 'Zmieniony', fields: 'Dział, stanowisko',
    changes: [['Dział', 'POK Warszawa', 'Rynki'], ['Stanowisko', 'Doradca klienta', 'Makler']] },
  { id: '001982', line: 97, name: 'Ewelina Kubiak', initials: 'EK', color: 2, title: 'Księgowa', dept: 'Finanse', email: 'e.kubiak@ms-dm.pl', phone: '+48 22 410 12 55', boss: 'Anna Wójcik', since: '8 sty 2017', contract: 'Umowa o pracę', op: 'Usunięty', fields: 'Dezaktywowany w Optimie' },
  { id: '003507', line: 377, name: 'Paweł Zając', initials: 'PZ', color: 3, title: 'Doradca klienta', dept: 'POK Łódź', email: 'p.zajac@ms-dm.pl', phone: '+48 42 410 08 31', boss: 'Maria Zielińska', since: '19 maj 2022', contract: 'Umowa o pracę', op: 'Usunięty', fields: 'Dezaktywowany w Optimie' },
  { id: '000417', line: 14, name: 'Marta Wilczek', initials: 'MW', color: 1, title: 'Doradca klienta', dept: 'POK Kraków', email: 'm.wilczek@ms-dm.pl', phone: '+48 12 410 20 04', boss: 'Joanna Pawlak', since: '4 kwi 2016', contract: 'Umowa o pracę', op: 'Bez zmian', fields: '—' },
  { id: '000533', line: 21, name: 'Tomasz Rybak', initials: 'TR', color: 0, title: 'Kierownik zespołu IT', dept: 'IT', email: 't.rybak@ms-dm.pl', phone: '+48 22 410 50 00', boss: 'Krzysztof Dąbrowski', since: '12 cze 2016', contract: 'Umowa o pracę', op: 'Bez zmian', fields: '—' },
]

export const REJECTED = [
  { id: '004221', line: 1187, name: 'Adam Lis', reason: 'Brak adresu e-mail', hint: 'Uzupełnij służbowy e-mail w kartotece pracownika.', field: 'email', value: '' },
  { id: '003995', line: 1203, name: 'Kinga Duda', reason: 'Nieznany kod działu', hint: 'Dział D-017 nie istnieje w MS DOS. Sprawdź kod lub dodaj dział.', field: 'kod_dzialu', value: 'D-017' },
  { id: '002877', line: 1231, name: 'Piotr Nowicki', reason: 'Zduplikowane ID Optima', hint: 'To samo ID występuje w wierszach 1 231 i 1 232.', field: 'id_pracownika', value: '002877' },
]
