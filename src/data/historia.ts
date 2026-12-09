// Historia zdarzeń (audyt): dane przykładowe, te same co w Figmie (sekcja „Historia zdarzeń”). Fikcyjne.
// Trasy: #/historia, #/historia?zdarzenie=<id>

export type EvType = 'Zmiana' | 'Akceptacja' | 'Utworzenie' | 'Usunięcie' | 'Eksport' | 'Blokada' | 'Logowanie' | 'Import'
export const TYPE_TONE = {
  'Zmiana': 'info', 'Akceptacja': 'ok', 'Utworzenie': 'ok', 'Usunięcie': 'danger', 'Eksport': 'violet', 'Blokada': 'warn', 'Logowanie': 'plain', 'Import': 'plain',
} as const

export type Actor =
  | { kind: 'person'; name: string; initials: string; color: number; role: string; email: string }
  | { kind: 'system'; name: string; icon: string; role: string }

const P = (name: string, initials: string, color: number, role: string, email: string): Actor => ({ kind: 'person', name, initials, color, role, email })
const MW = P('Marta Wilczek', 'MW', 1, 'Administrator CBU', 'm.wilczek@ms-dm.pl')
const RG = P('Rafał Górski', 'RG', 1, 'Kierownik zespołu Rynki', 'r.gorski@ms-dm.pl')
const JP = P('Joanna Pawlak', 'JP', 0, 'Kierownik POK Gdańsk', 'j.pawlak@ms-dm.pl')
const TR = P('Tomasz Rybak', 'TR', 0, 'Kierownik zespołu IT', 't.rybak@ms-dm.pl')
const EK = P('Ewa Kamińska', 'EK', 2, 'Compliance', 'e.kaminska@ms-dm.pl')
const MS = P('Michał Sobczak', 'MS', 3, 'Starszy doradca klienta', 'm.sobczak@ms-dm.pl')
const AL = P('Agnieszka Lis', 'AL', 2, 'Doradca klienta', 'a.lis@ms-dm.pl')
const KM = P('Karolina Mazur', 'KM', 0, 'Doradca klienta', 'k.mazur@ms-dm.pl')
const HR: Actor = { kind: 'system', name: 'System · Import z HR', icon: 'zap', role: 'Zadanie nocne, Optima' }
const LOCK: Actor = { kind: 'system', name: 'Login p.nowicki', icon: 'lock', role: 'Nieudane logowanie, konto nierozpoznane' }

/** Zdanie zdarzenia: zwykły tekst i [pogrubione] nazwy obiektów */
export type Part = string | [string]

export type Ev = {
  id: string; day: string; time: string; actor: Actor; text: Part[]; module: string; type: EvType
  changes?: [string, string, string][]; details: [string, string][]
}

const dev = (ip: string, ua = 'Edge 131 · Windows 11', login = 'Microsoft + kod SMS'): [string, string][] => [['Logowanie', login], ['Adres IP', ip], ['Urządzenie', ua]]

export const EVENTS: Ev[] = [
  { id: 'EV-20261209-0192', day: '2026-12-09', time: '14:32:08', actor: MW, text: ['Nadała rolę ', ['Doradca klienta'], ' kontu ', ['Karolina Mazur']], module: 'Uprawnienia (CBU)', type: 'Zmiana',
    changes: [['Rola', 'Asystent POK', 'Doradca klienta'], ['Profil dostępu', 'POK – podstawowy', 'POK – doradca']],
    details: [['Obiekt', 'Konto · Karolina Mazur'], ['ID Optima obiektu', '004218'], ['Podstawa', 'Wniosek WN-2026-0418'], ...dev('10.12.4.31'), ['Wynik', 'Zapisano w CBU, bez błędów']] },
  { id: 'EV-20261209-0187', day: '2026-12-09', time: '13:05:41', actor: RG, text: ['Zatwierdził wniosek ', ['WN-2026-0412'], ' o dostęp do Transakcji'], module: 'Uprawnienia (CBU)', type: 'Akceptacja',
    changes: [['Status wniosku', 'Czeka na przełożonego', 'Do wykonania przez IT']],
    details: [['Obiekt', 'Wniosek WN-2026-0412'], ['Wnioskujący', 'Michał Sobczak'], ['Zasób', 'Transakcje · odczyt'], ...dev('10.12.6.18'), ['Wynik', 'Przekazano do IT']] },
  { id: 'EV-20261209-0171', day: '2026-12-09', time: '11:48:19', actor: JP, text: ['Zmieniła dane klienta ', ['Anna Wójcik'], ': telefon, adres'], module: 'Klient', type: 'Zmiana',
    changes: [['Telefon', '+48 601 220 114', '+48 601 220 941'], ['Adres korespondencyjny', 'ul. Długa 12/4, Gdańsk', 'ul. Chlebnicka 8/2, Gdańsk']],
    details: [['Obiekt', 'Klient · Anna Wójcik'], ['Numer klienta', 'KL-0048812'], ['Podstawa', 'Dyspozycja klienta w POK'], ...dev('10.14.1.52', 'Chrome 131 · Windows 11'), ['Wynik', 'Zapisano']] },
  { id: 'EV-20261209-0158', day: '2026-12-09', time: '10:12:55', actor: TR, text: ['Wyeksportował ', ['Transakcje'], ' do CSV, 1 248 wierszy'], module: 'Sprzedaż', type: 'Eksport',
    details: [['Obiekt', 'Lista Transakcje'], ['Filtry', 'Grudzień 2026 · wszystkie rachunki'], ['Plik', 'transakcje_20261209.csv · 412 KB'], ...dev('10.12.2.7'), ['Wynik', 'Plik pobrany']] },
  { id: 'EV-20261209-0149', day: '2026-12-09', time: '09:31:02', actor: EK, text: ['Usunęła notatkę służbową ', ['NS-8812']], module: 'Klient', type: 'Usunięcie',
    changes: [['Notatka', 'Rozmowa o profilu MiFID, 2 strony', '(usunięta)']],
    details: [['Obiekt', 'Notatka służbowa NS-8812'], ['Klient', 'Piotr Nowak'], ['Powód', 'Duplikat notatki NS-8811'], ...dev('10.12.5.40'), ['Wynik', 'Przeniesiono do kosza na 30 dni']] },
  { id: 'EV-20261209-0141', day: '2026-12-09', time: '08:44:37', actor: LOCK, text: ['3 nieudane logowania, konto zablokowane na 15 min'], module: 'Logowanie', type: 'Blokada',
    details: [['Login', 'p.nowicki'], ['Próby', '08:43:51, 08:44:12, 08:44:37'], ['Logowanie', 'Login i hasło'], ['Adres IP', '83.24.117.9 (spoza sieci firmy)'], ['Urządzenie', 'Safari 18 · macOS'], ['Wynik', 'Blokada do 08:59:37']] },
  { id: 'EV-20261209-0139', day: '2026-12-09', time: '08:41:10', actor: MS, text: ['Zalogował się kontem Microsoft'], module: 'Logowanie', type: 'Logowanie',
    details: [['Konto', 'm.sobczak@ms-dm.pl'], ...dev('10.12.4.77'), ['Wynik', 'Sesja ważna do 20:41']] },
  { id: 'EV-20261209-0101', day: '2026-12-09', time: '02:01:42', actor: HR, text: ['Import z Optimy: 6 dodanych, 14 zmienionych, 2 usuniętych'], module: 'Import z HR', type: 'Import',
    details: [['Plik', 'hr_export_20261208.csv'], ['Wierszy w pliku', '1 248'], ['Odrzucone', '3 wiersze'], ['Czas trwania', '1 min 42 s'], ['ID zadania', 'imp-20261208-0200'], ['Wynik', 'Udany, z odrzuconymi wierszami']] },
  { id: 'EV-20261208-0233', day: '2026-12-08', time: '17:22:04', actor: AL, text: ['Utworzyła zapis na ', ['BEST S.A. seria R2'], ' dla ', ['Piotr Nowak']], module: 'Sprzedaż', type: 'Utworzenie',
    details: [['Obiekt', 'Zapis ZO-2026-1187'], ['Kwota', '50 000 PLN'], ['Klient', 'Piotr Nowak'], ...dev('10.14.2.19', 'Chrome 131 · Windows 11'), ['Wynik', 'Zapis przekazany do emitenta']] },
  { id: 'EV-20261208-0219', day: '2026-12-08', time: '16:03:50', actor: MW, text: ['Odebrała dostęp ', ['CBU - Role'], ' kontu ', ['Paweł Zając']], module: 'Uprawnienia (CBU)', type: 'Usunięcie',
    changes: [['Dostęp CBU - Role', 'Edycja', '(brak)']],
    details: [['Obiekt', 'Konto · Paweł Zając'], ['ID Optima obiektu', '003507'], ['Podstawa', 'Dezaktywacja w Optimie (import z 8 gru)'], ...dev('10.12.4.31'), ['Wynik', 'Zapisano w CBU, bez błędów']] },
  { id: 'EV-20261208-0204', day: '2026-12-08', time: '14:47:31', actor: KM, text: ['Złożyła wniosek ', ['WN-2026-0418'], ' o rolę Doradca klienta'], module: 'Uprawnienia (CBU)', type: 'Utworzenie',
    details: [['Obiekt', 'Wniosek WN-2026-0418'], ['Uzasadnienie', 'Nowe stanowisko od 1 grudnia'], ...dev('10.14.2.33', 'Edge 131 · Windows 11'), ['Wynik', 'Czeka na przełożonego']] },
  { id: 'EV-20261208-0188', day: '2026-12-08', time: '11:09:12', actor: RG, text: ['Zmienił stanowisko w karcie ', ['Rafał Górski']], module: 'Kadry', type: 'Zmiana',
    changes: [['Stanowisko', 'Doradca klienta', 'Makler'], ['Dział', 'POK Warszawa', 'Rynki']],
    details: [['Obiekt', 'Osoba · Rafał Górski'], ['ID Optima obiektu', '003311'], ['Podstawa', 'Aneks do umowy z 1 gru 2026'], ...dev('10.12.6.18'), ['Wynik', 'Zapisano']] },
  { id: 'EV-20261207-0090', day: '2026-12-07', time: '09:15:44', actor: TR, text: ['Zmienił parametr systemowy ', ['Czas sesji']], module: 'Parametry systemowe', type: 'Zmiana',
    changes: [['Czas sesji', '8 godz.', '12 godz.']],
    details: [['Obiekt', 'Parametr session.timeout'], ['Podstawa', 'Zgłoszenie IT ZIT-2026-311'], ...dev('10.12.2.7'), ['Wynik', 'Obowiązuje od następnego logowania']] },
]

export const DAY_LABEL: Record<string, string> = {
  '2026-12-09': 'Dzisiaj · środa, 9 grudnia 2026',
  '2026-12-08': 'Wczoraj · wtorek, 8 grudnia 2026',
  '2026-12-07': 'Poniedziałek, 7 grudnia 2026',
}
export const DAY_LONG: Record<string, string> = { '2026-12-09': '9 grudnia 2026', '2026-12-08': '8 grudnia 2026', '2026-12-07': '7 grudnia 2026' }

export const TOTAL = 2384
export const plainText = (t: Part[]) => t.map(p => (typeof p === 'string' ? p : p[0])).join('')
