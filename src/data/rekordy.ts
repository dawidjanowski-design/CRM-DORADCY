// Dane trzech kart rekordu (klient, emitent, emisja FIZ).
// Źródło: zapisane strony ERP z paczki „htmls” (klient.html, emitent.html, emisja FIZ.html).
// Wartości przepisane 1:1; puste pole z ERP = null i na ekranie „Brak w rekordzie”.
// Etykiety zakładek, akcje i wskazówki o korekcie w Sidomie pochodzą z briefu UX.

export type Val = string | null
export type KV = [label: string, value: Val]

/* ================= Klient ================= */
export const KLIENT = {
  name: 'Jan Kowalski',
  initials: 'JK',
  pos: '133 z 18 526',
  phone: '500 000 000',
  email: 'test@example.com',
  advisor: 'Doradca Testowy',
  status: 'Doradca Sprzedaż MIFID',      // „Status” w sekcji „Więcej informacji”
  contactPref: 'Centrala w imieniu Doradcy',
  summary: 'Osoba fizyczna krajowa · Rezydent · PESEL 00000000000',
  acquisition: 'Marketing · Sidoma · właściciel rekordu FX DM',
  consentsSigned: '31.05.2022',
}

export const PORTFEL = {
  asOf: '09.12.2026',
  total: '239 613,23 zł',                // Razem (PLN+EUR+USD), rachunek własny
  pln: '179 311,51 zł',
  eur: '13 546,99 zł',                   // ERP podaje kwotę z jednostką „zł”
  cash: '610,92 zł',
  inTransit: null as Val,               // środki w drodze: brak pola w klient.html
  blocked: null as Val,                 // blokady gotówki: brak pola w klient.html (blokady są tylko przy zapisach)
  papers: '178 700,59 zł',
  bonds: '178 700,59 zł',
  other: '0,00 zł',
}

export type Account = {
  no: string; role: string; status: string; modified: string
  cash: string; papers: string; total: string; asOf: string
  pln?: string; eur?: string; bonds?: string; other?: string
}
export const ACCOUNTS_OWN: Account[] = [
  { no: '00-00-000001', role: 'Właściciel', status: 'Aktywne', modified: '05.08.2026', cash: '610,92 zł', papers: '178 700,59 zł', total: '239 613,23 zł', asOf: '09.12.2026',
    pln: '179 311,51 zł', eur: '13 546,99 zł', bonds: '178 700,59 zł', other: '0,00 zł' },
]
export const ACCOUNTS_REP: Account[] = [
  { no: '00-00-000002', role: 'Reprezentant', status: 'Aktywne', modified: '05.08.2026', cash: '0,00 zł', papers: '0,00 zł', total: '0,00 zł', asOf: '09.12.2026' },
]

export const HISTORIA = { total: 8, rows: [
  { title: 'test XX', who: 'Pracownik B', when: '20.11.2025, 10:15', unread: true },
  { title: 'RE: [Zgłoszenie nr 223] test XX – aktualizacja', who: 'Pracownik A', when: '20.11.2025, 10:13', unread: false },
  { title: 'RE: [Zgłoszenie nr 223] test XX – aktualizacja', who: 'Pracownik A', when: '04.11.2025, 14:49', unread: true },
  { title: 'test XX', who: 'Pracownik B', when: '04.11.2025, 14:41', unread: true },
  { title: 'RE: [Zgłoszenie nr 217] testXX02', who: 'Zespół IT (TEST)', when: '27.10.2025, 13:19', unread: true },
] }

export const ZAPISY = { total: 60, rows: [
  ['EMITENT E seria AN3', '191', '10 000,00 zł', '17.02.2023', '47', '4 700,00 zł'],
  ['EMITENT DELTA seria C4', '401', '2 700,00 zł', '21.06.2024', '8', '800,00 zł'],
  ['EMITENT F seria P2024B', '347', '7 000,00 zł', '12.12.2024', '0', '0,00 zł'],
  ['EMITENT H seria PPZ2', '391', '7 100,00 zł', '19.01.2024', '24', '2 366,88 zł'],
  ['EMITENT I SPÓŁKA AKCYJNA seria P2023B', '544', '2 000,00 zł', '25.03.2024', '1', '1 000,00 zł'],
] }

export const ZLECENIA = { total: 216, rows: [
  ['00-00-000001 PLANON000009 S', 'S', '19', '1 970,68 zł', '0', '0,00 zł'],
  ['00-00-000001 PLANON000010 AK', 'AK', '46', '4 636,80 zł', '0', '0,00 zł'],
  ['00-00-000001 PLANON000003 S', 'S', '202', '20 551,48 zł', '0', '0,00 zł'],
  ['00-00-000001 PLANON000008 AS', 'AS', '100', '10 094,00 zł', '49', '4 929,40 zł'],
  ['00-00-000001 XXANON0011_N K', 'K', '5', '489,00 zł', '2', '195,60 zł'],
] }

export const TRANSAKCJE = { total: 43, rows: [
  ['08.06.2026', 'PLANON000008', 'Kupno', '14', '1 407,84 zł'],
  ['18.03.2024', 'PLANON000006', 'Sprzedaż', '14', '14 475,72 zł'],
  ['27.02.2024', 'PLANON000004', 'Sprzedaż', '5', '514,00 zł'],
  ['09.08.2023', 'PLANON000003', 'Sprzedaż', '30', '2 996,70 zł'],
  ['14.07.2023', 'PLANON000002', 'Sprzedaż', '25', '2 550,25 zł'],
] }

export const DANE_KLIENTA: { title: string; rows: KV[] }[] = [
  { title: 'Informacje o kliencie', rows: [
    ['Imię', 'JAN'], ['Nazwisko / nazwa firmy', 'KOWALSKI'], ['Tel. komórkowy', '500000000'], ['Adres e-mail', 'test@example.com'],
    ['Adres główny', 'PRZYKŁADOWA 1, 00-000 MIASTO, WOJEWÓDZTWO, PL'], ['Adres dodatkowy', 'PRZYKŁADOWA 1, 00-000 MIASTO, WOJEWÓDZTWO, PL'],
    ['Opis', null], ['Przypisane do', 'Doradca Testowy'],
  ] },
  { title: 'Dane szczegółowe', rows: [
    ['PESEL', '00000000000'], ['Status dewizowy', 'Rezydent'], ['Typ dowodu tożsamości', 'Dowód Osobisty'], ['Nr dowodu tożsamości', 'ABC000000'],
    ['Data ważności dokumentu', '2025-07-07'], ['NIP', null], ['REGON', null], ['Certyfikat rezydencji', 'N'], ['Data ważności certyfikatu', null],
    ['Kod LEI', null], ['Data ważności kodu LEI', null],
  ] },
  { title: 'SInF', rows: [
    ['Rodzaj klienta', 'Osoba Fizyczna Krajowa'], ['Rodzaj klienta wg GIIF', 'Osoba fizyczna'], ['Kraj urodzenia', null], ['Obywatelstwo', 'Polska'], ['Kraj wydania dokumentu', 'Polska'],
  ] },
  { title: 'Więcej informacji', rows: [
    ['Status', 'Doradca Sprzedaż MIFID'], ['Opis statusu', null], ['Preferowany kontakt przez', 'Centrala w imieniu Doradcy'],
    ['Źródło pozyskania', 'Marketing'], ['Szczegóły źródła', 'Sidoma'], ['Kampania marketingowa', null], ['Właściciel rekordu', 'FX DM'], ['Znacznik akcji FX', null],
  ] },
]

export const MIFID: KV[] = [
  ['Status oceny MiFID II', 'Aktualna'], ['Data uzupełnienia ankiety', '2026-07-01'], ['Data ważności ankiety', '2027-06-30'],
  ['Umowa o doradztwo inwestycyjne', null], ['Grupa docelowa', 'Akumulacyjna rozszerzona'], ['Horyzont inwestycyjny', 'powyżej 6 lat'],
  ['Rekomendowana kwota inwestycji', '0 000,00 zł'], ['ESG', null], ['Inne waluty', 'USD'], ['Kwota docelowo do zainwestowania', 'od 300.000,00'],
]
export const AML: KV[] = [
  ['Poziom ryzyka', 'Ryzyko normalne'], ['Klient jest PEP', null], ['Beneficjent rzeczywisty jest PEP', null],
]
export const OSINT: KV[] = [
  ['Status OSINT', 'Sprawdzone automatycznie'], ['Ostatni przebieg automatyczny', '2026-12-10 03:30'], ['Listy sankcyjne', 'Nie'],
  ['Kara KNF', 'Nie'], ['Podejrzane PKD', 'Nie'], ['SIP (Special Interest Person)', 'Nie'], ['Zła reputacja', 'Nie'],
]
export const ZGODY: KV[] = [
  ['Przetwarzanie danych osobowych w celach marketingowych', null],
  ['Informacje handlowe drogą elektroniczną (e-mail)', null],
  ['Marketing na telefon', null],
  ['Produkty i usługi podmiotów współpracujących', null],
]
export const ZGODY_META: KV[] = [
  ['Data podpisania formularza zgód', '2022-05-31'], ['Wycofanie zgód', null], ['Wypisanie się z kampanii mailingowych', null], ['Twarde odbicie', null],
]

/* ================= Emitent ================= */
export const EMITENT = {
  name: 'EMITENT ALFA',
  pos: '1 z 584',
  note: 'import z Sidoma',
  series: [
    { name: 'EMITENT ALFA seria A26', modified: '04.12.2026, 23:01' },
    { name: 'EMITENT ALFA seria B26', modified: '04.12.2026, 23:02' },
  ],
  registry: [['Nazwa', 'EMITENT ALFA'], ['NIP', null], ['KRS', null], ['REGON', null], ['LEI', null], ['Kod KDPW', null], ['Opis', 'import z Sidoma']] as KV[],
  registryFull: [
    ['Nazwa', 'EMITENT ALFA'], ['Telefon do biura', null], ['Strona WWW', null], ['Adres e-mail', null], ['NIP', null], ['REGON', null], ['KRS', null], ['LEI', null],
    ['NIK (dotyczy TFI)', null], ['Emitent – kod uczestnika KDPW', null], ['Typ innego dokumentu rejestrowego', null], ['Inny numer rejestrowy', null],
    ['Adres korespondencyjny', null], ['Adres dostawy', null], ['Opis', 'import z Sidoma'],
  ] as KV[],
  more: [
    ['Rodzaj partnera', null], ['Branża', null], ['Roczne dochody', null], ['Pracownicy', null], ['Kod GLN', null], ['Symbol giełdowy', null],
    ['Członek / udziałowiec', null], ['Rodzaj działalności gospodarczej', null], ['Kampania', null], ['Ocena', null], ['Przypisane do', null],
  ] as KV[],
  relations: [['Klienci', '0'], ['Członek organizacji', '0'], ['Zgłoszenia IT', '0'], ['Emisje obligacji', '2'], ['Produkty', '1'], ['Emisje FIZ', '0'], ['Zakupione produkty i usługi', '0'], ['Restrykcje', '0']] as KV[],
}

/* ================= Emisja FIZ ================= */
export const FIZ = {
  issuer: 'EMITENT GAMMA',
  series: 'XX0000000001',
  pos: '5 z 236 281',
  isin: 'XX0000000001',
  currency: 'PLN',
  offer: 'Publiczna',
  subFrom: '05.12.2026',
  subTo: '05.12.2026',
  value: '100 000 000,00 zł',
  terms: [
    ['Produkt', 'EMITENT GAMMA'], ['Wartość nominalna', '0,00'], ['Cena emisyjna', '0,00'], ['Wielkość emisji (liczba certyfikatów)', null],
    ['Kod produktu', null], ['Oferowane za pośrednictwem Firma X', null], ['Opis', 'import z Sidoma'],
  ] as KV[],
  termsFull: [
    ['Seria', 'XX0000000001'], ['Subskrypcja od', '2026-12-05'], ['Subskrypcja do', '2026-12-05'], ['Data przydziału', null],
    ['Wartość nominalna', '0,00'], ['Waluta', 'PLN'], ['Cena emisyjna', '0,00'], ['Wielkość emisji (liczba certyfikatów)', null],
    ['Wartość emisji certyfikatów', '100 000 000,00'], ['Typ oferty', 'Publiczna'], ['Kod produktu', null], ['Oferowane za pośrednictwem Firma X', null],
    ['Kod ISIN', 'XX0000000001'], ['Opis', 'import z Sidoma'], ['Produkty', 'EMITENT GAMMA'], ['Partnerzy', null],
  ] as KV[],
  mifid: [
    ['Minimalny horyzont inwestycyjny (lata)', null], ['Grupa docelowa', null], ['Grupa negatywna', null], ['Brak określonej grupy docelowej', null],
  ] as KV[],
  pn: [['Ręczne numerowanie PN', null], ['Automatyczny proces wysyłki PN', null]] as KV[],
  kdpw: [
    ['Twórz komunikat seis.reg.001.02', null], ['Data wygenerowania', null], ['Tymczasowy identyfikator instrumentu', null], ['Nazwa skrócona instrumentu', null],
    ['Grupa papieru', 'Certyfikaty inwestycyjne na okaziciela'], ['Planowana data rejestracji w KDPW', null], ['Rozszerzenie uczestnictwa w KDPW', null],
    ['Funkcja Agenta Emisji', null], ['Sposób zatwierdzenia prospektu', 'Zatwierdzenie prospektu emisji'], ['Data zatwierdzenia prospektu', null],
    ['Zwolnienie z art. 1 ust. 4 lit. b rozporządzenia 2017/1129', null], ['Inna podstawa prawna', null], ['Rynek obrotu', null],
  ] as KV[],
}
