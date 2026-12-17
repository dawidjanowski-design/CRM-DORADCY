// Import z HR (Optima): dane przykładowe, te same co w Figmie (sekcja „Import z HR”) i w Storybooku. Fikcyjne.
// Trasy: #/import-hr[?strona=N] (historia), #/import-hr/<id> (szczegóły), ?tab=bledy, ?wiersz=<ID Optima>

export type RunFile = { name: string; why: string; tone: 'info' | 'warn' | 'violet'; rows: string; count: number; ids?: string[] }   // ids: wiersze (ID Optima) z tego pliku; reszta z pierwszego
export type Run = {
  id: string; date: string; long: string; time: string; status: 'ok' | 'error'
  trigger: 'auto' | 'manual'; by?: string                // uruchomienie: automatycznie albo ręcznie przez IT
  link?: string                                         // każda próba to osobny wiersz; nieudane próby jednego dnia prowadzą do wspólnych szczegółów
  tries?: string[]; total?: string                      // godziny wszystkich prób i łączny czas na ekranie nieudanego importu
  files: number; fileList?: RunFile[]                   // w jednym imporcie może zostać wczytanych kilka plików
  added: number; changed: number; rejected: number; inFile: number; file: string; duration: string; note?: string
}

const RECENT: Run[] = [
  { id: '2026-12-08', date: 'Wt, 8 gru 2026', long: 'Wtorek, 8 grudnia 2026', time: '02:00', status: 'ok', trigger: 'auto', files: 1, added: 6, changed: 14, rejected: 2, inFile: 1248, file: 'hr_export_20261208.csv', duration: '1 min 42 s', note: '2 wiersze odrzucone' },
  { id: '2026-12-07-1120', date: 'Pn, 7 gru 2026', long: 'Poniedziałek, 7 grudnia 2026', time: '11:20', status: 'ok', trigger: 'manual', by: 'M. Wilczek', files: 1, added: 0, changed: 2, rejected: 0, inFile: 1244, file: 'hr_export_20261207.csv', duration: '48 s' },
  { id: '2026-12-07', date: 'Pn, 7 gru 2026', long: 'Poniedziałek, 7 grudnia 2026', time: '02:00', status: 'ok', trigger: 'auto', files: 3, added: 2, changed: 9, rejected: 0, inFile: 1254, file: 'hr_export_20261207.csv', duration: '2 min 05 s',
    fileList: [
      { name: 'hr_export_20261207.csv', why: 'Nowy plik', tone: 'info', rows: '1 251 wierszy', count: 1251 },
      { name: 'hr_export_20261204.csv', why: 'Poprawiony w Optimie (wersja 2)', tone: 'warn', rows: '1 wiersz wczytany ponownie', count: 1, ids: ['002145'] },
      { name: 'hr_export_20261201.csv', why: 'Ponowienie: dodano brakujące stanowisko', tone: 'violet', rows: '2 wiersze wczytane ponownie', count: 2, ids: ['004218', '004220'] },
    ] },
  { id: '2026-12-06', date: 'Nd, 6 gru 2026', long: 'Niedziela, 6 grudnia 2026', time: '02:00', status: 'ok', trigger: 'auto', files: 1, added: 0, changed: 1, rejected: 0, inFile: 1242, file: 'hr_export_20261206.csv', duration: '1 min 21 s' },
  { id: '2026-12-05', date: 'Sb, 5 gru 2026', long: 'Sobota, 5 grudnia 2026', time: '02:00', status: 'ok', trigger: 'auto', files: 1, added: 0, changed: 0, rejected: 0, inFile: 1242, file: 'hr_export_20261205.csv', duration: '1 min 19 s' },
  { id: '2026-12-04', date: 'Pt, 4 gru 2026', long: 'Piątek, 4 grudnia 2026', time: '02:00', status: 'ok', trigger: 'auto', files: 1, added: 11, changed: 23, rejected: 1, inFile: 1243, file: 'hr_export_20261204.csv', duration: '1 min 55 s', note: '1 wiersz odrzucony' },
  { id: '2026-12-03-0210', link: '2026-12-03', date: 'Czw, 3 gru 2026', long: 'Czwartek, 3 grudnia 2026', time: '02:10', status: 'error', trigger: 'auto', files: 0, added: 0, changed: 0, rejected: 0, inFile: 0, file: 'hr_export_20261203.csv', duration: '4 s', note: 'Brak pliku z Optimy' },
  { id: '2026-12-03-0205', link: '2026-12-03', date: 'Czw, 3 gru 2026', long: 'Czwartek, 3 grudnia 2026', time: '02:05', status: 'error', trigger: 'auto', files: 0, added: 0, changed: 0, rejected: 0, inFile: 0, file: 'hr_export_20261203.csv', duration: '4 s', note: 'Brak pliku z Optimy' },
  { id: '2026-12-03', date: 'Czw, 3 gru 2026', long: 'Czwartek, 3 grudnia 2026', time: '02:00', status: 'error', trigger: 'auto', tries: ['02:00', '02:05', '02:10'], total: '12 s', files: 0, added: 0, changed: 0, rejected: 0, inFile: 0, file: 'hr_export_20261203.csv', duration: '4 s', note: 'Brak pliku z Optimy' },
  { id: '2026-12-02-0205', date: 'Śr, 2 gru 2026', long: 'Środa, 2 grudnia 2026', time: '02:05', status: 'ok', trigger: 'auto', files: 1, added: 3, changed: 12, rejected: 0, inFile: 1233, file: 'hr_export_20261202.csv', duration: '1 min 40 s' },
  { id: '2026-12-02', date: 'Śr, 2 gru 2026', long: 'Środa, 2 grudnia 2026', time: '02:00', status: 'error', trigger: 'auto', tries: ['02:00'], files: 0, added: 0, changed: 0, rejected: 0, inFile: 0, file: 'hr_export_20261202.csv', duration: '4 s', note: 'Brak pliku z Optimy' },
]

/* starsze importy (codziennie o 02:00) – tylko do stronicowania historii, razem 34 wiersze jak w Figmie */
const DAYS = ['Nd', 'Pn', 'Wt', 'Śr', 'Czw', 'Pt', 'Sb']
const DAYS_LONG = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota']
const MON = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru']
const MON_LONG = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia']
const OLDER: Run[] = Array.from({ length: 23 }, (_, i) => {
  const d = new Date(Date.UTC(2026, 11, 1 - i))
  const [y, m, day, w] = [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), d.getUTCDay()]
  const ymd = `${y}${String(m + 1).padStart(2, '0')}${String(day).padStart(2, '0')}`
  const added = (i * 7) % 5, changed = (i * 5) % 11 + 1, rejected = i === 0 ? 2 : 0
  return {
    id: `${y}-${String(m + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`, date: `${DAYS[w]}, ${day} ${MON[m]} ${y}`, long: `${DAYS_LONG[w]}, ${day} ${MON_LONG[m]} ${y}`,
    time: '02:00', status: 'ok', trigger: 'auto', files: 1, added, changed, rejected, inFile: 1236 - i, file: `hr_export_${ymd}.csv`,
    duration: `1 min ${30 + (i * 3) % 20} s`, note: rejected ? `${rejected} wiersze odrzucone` : undefined,
  }
})

// każdy import z plikiem ma listę plików; przy jednym pliku to po prostu nowy plik z Optimy
const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
export const RUNS: Run[] = [...RECENT, ...OLDER].map(r => r.fileList || !r.files ? r
  : { ...r, fileList: [{ name: r.file, why: 'Nowy plik', tone: 'info' as const, rows: `${fmt(r.inFile)} wierszy`, count: r.inFile }] })

// import nie usuwa pracowników: operacje to tylko dodanie, zmiana albo brak zmian
export type Op = 'Dodany' | 'Zmieniony' | 'Bez zmian'
export const OP_TONE = { 'Dodany': 'ok', 'Zmieniony': 'info', 'Bez zmian': 'plain' } as const

export type Row = {
  id: string; line: number; name: string; initials: string; color: number; title: string; dept: string; phone: string
  boss: string; since: string; contract: string; op: Op; fields: string; changes?: [string, string, string][]
}
export const ROWS: Row[] = [
  { id: '004218', line: 1241, name: 'Karolina Mazur', initials: 'KM', color: 0, title: 'Doradca klienta', dept: 'POK Kraków', phone: '+48 12 410 22 18', boss: 'Joanna Pawlak', since: '1 gru 2026', contract: 'Umowa o pracę', op: 'Dodany', fields: 'Nowy pracownik' },
  { id: '004219', line: 1242, name: 'Bartosz Wróbel', initials: 'BW', color: 1, title: 'Analityk ryzyka', dept: 'Compliance', phone: '+48 22 410 31 07', boss: 'Ewa Kamińska', since: '1 gru 2026', contract: 'Umowa o pracę', op: 'Dodany', fields: 'Nowy pracownik' },
  { id: '004220', line: 1243, name: 'Natalia Krupa', initials: 'NK', color: 2, title: 'Specjalista ds. emisji', dept: 'Emisje', phone: '+48 22 410 35 60', boss: 'Tomasz Lewandowski', since: '7 gru 2026', contract: 'B2B', op: 'Dodany', fields: 'Nowy pracownik' },
  { id: '003870', line: 412, name: 'Michał Sobczak', initials: 'MS', color: 3, title: 'Starszy doradca klienta', dept: 'POK Warszawa', phone: '+48 22 410 37 15', boss: 'Agnieszka Lis', since: '3 mar 2021', contract: 'Umowa o pracę', op: 'Zmieniony', fields: 'Stanowisko, przełożony',
    changes: [['Stanowisko', 'Doradca klienta', 'Starszy doradca klienta'], ['Przełożony', 'Joanna Pawlak', 'Agnieszka Lis']] },
  { id: '002145', line: 208, name: 'Joanna Pawlak', initials: 'JP', color: 0, title: 'Kierownik POK', dept: 'POK Gdańsk', phone: '+48 58 410 11 02', boss: 'Krzysztof Dąbrowski', since: '15 wrz 2018', contract: 'Umowa o pracę', op: 'Zmieniony', fields: 'Telefon służbowy',
    changes: [['Telefon służbowy', '+48 58 410 11 00', '+48 58 410 11 02']] },
  { id: '003311', line: 351, name: 'Rafał Górski', initials: 'RG', color: 1, title: 'Makler', dept: 'Rynki', phone: '+48 22 410 44 19', boss: 'Piotr Nowak', since: '2 lis 2020', contract: 'Umowa o pracę', op: 'Zmieniony', fields: 'Dział, stanowisko',
    changes: [['Dział', 'POK Warszawa', 'Rynki'], ['Stanowisko', 'Doradca klienta', 'Makler']] },
  { id: '001982', line: 97, name: 'Ewelina Kubiak', initials: 'EK', color: 2, title: 'Księgowa', dept: 'Finanse', phone: '+48 22 410 12 55', boss: 'Anna Wójcik', since: '8 sty 2017', contract: 'Umowa o pracę', op: 'Zmieniony', fields: '—' },
  { id: '003507', line: 377, name: 'Paweł Zając', initials: 'PZ', color: 3, title: 'Doradca klienta', dept: 'POK Łódź', phone: '+48 42 410 08 31', boss: 'Maria Zielińska', since: '19 maj 2022', contract: 'Umowa o pracę', op: 'Zmieniony', fields: '—' },
  { id: '000417', line: 14, name: 'Marta Wilczek', initials: 'MW', color: 1, title: 'Doradca klienta', dept: 'POK Kraków', phone: '+48 12 410 20 04', boss: 'Joanna Pawlak', since: '4 kwi 2016', contract: 'Umowa o pracę', op: 'Bez zmian', fields: '—' },
  { id: '000533', line: 21, name: 'Tomasz Rybak', initials: 'TR', color: 0, title: 'Kierownik zespołu IT', dept: 'IT', phone: '+48 22 410 50 00', boss: 'Krzysztof Dąbrowski', since: '12 cze 2016', contract: 'Umowa o pracę', op: 'Bez zmian', fields: '—' },
]

export const REJECTED = [
  { id: '003995', line: 1203, name: 'Kinga Duda', reason: 'Nieznany kod działu', hint: 'Dział D-017 nie istnieje w MS DOS. Sprawdź kod lub dodaj dział.', field: 'kod_dzialu', value: 'D-017' },
  { id: '002877', line: 1231, name: 'Piotr Nowicki', reason: 'Zduplikowane ID Optima', hint: 'To samo ID występuje w wierszach 1 231 i 1 232.', field: 'id_pracownika', value: '002877' },
]

/** Plik, z którego pochodzi wiersz importu (przy imporcie z kilku plików) */
export const fileOf = (run: Run, id: string) => { const fl = run.fileList ?? []; return (fl.find(f => f.ids?.includes(id)) ?? fl[0])?.name ?? run.file }
