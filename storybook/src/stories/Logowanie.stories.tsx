import type { Meta, StoryObj } from '@storybook/react'
import { AlertCircle, ArrowLeft, ChevronDown, Clock, KeyRound, Layers, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/components/ui/input-otp'
import { Spinner } from '@/components/ui/spinner'
import { MicrosoftMark, Wordmark } from '@/components/patterns'
import { cn } from '@/lib/utils'
import { useState } from 'react'

/* Ekran logowania (prototyp: #/logowanie): konto Microsoft (jak w Teams), login i hasło jako druga droga, potem kod SMS.
   Lewa kolumna 440 px z formularzem, prawa ciemna plansza (w prototypie z animacją modułów). Dane fikcyjne. */
const meta: Meta = {
  title: 'Ekrany/Logowanie',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
}
export default meta

const IT_PHONE = '22 455 10 99'

function Layout({ children, help = true }: { children: React.ReactNode; help?: boolean }) {
  return (
    <div className="grid min-h-[820px] grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] bg-card max-md:grid-cols-1">
      <div className="relative mx-auto flex w-full max-w-[440px] flex-col justify-center gap-6 px-10 pt-24 pb-[72px] max-sm:px-5">
        <div className="absolute top-7 left-10 text-foreground max-sm:left-5"><Wordmark width={120} /></div>
        {children}
        {help && (
          <div className="flex flex-col items-start gap-1 text-[13px]">
            <button className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">Problem z logowaniem?</button>
            <span className="text-muted-foreground">Bez VPN? Zadzwoń do IT: <span className="tabular-nums">{IT_PHONE}</span></span>
          </div>
        )}
        <p className="absolute bottom-7 left-10 m-0 text-xs text-muted-foreground max-sm:left-5">Dom Maklerski · system wewnętrzny dla pracowników</p>
      </div>
      <aside aria-hidden="true" className="relative m-2 flex flex-col overflow-hidden rounded-2xl bg-[#131316] p-10 pb-11 text-white max-md:hidden">
        <div className="flex flex-1 items-center justify-center">
          <span className="grid size-16 place-items-center rounded-2xl bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,.15)]"><Layers className="size-7" /></span>
        </div>
        <h2 className="m-0 max-w-sm text-xl leading-7 font-semibold">Wszystkie moduły pod jednym logowaniem</h2>
        <p className="mt-2 max-w-sm text-[13px] leading-5 text-white/60">Klient, sprzedaż, emisje, compliance i kadry. Widzisz te, do których masz dostęp.</p>
      </aside>
    </div>
  )
}

function Title() {
  return (
    <div className="mb-6 flex flex-col gap-0.5 border-b border-border pb-5" role="img" aria-label="MS DOS: Dane, Operacje, Sprawy">
      <span className="font-mono text-[22px] leading-7 text-foreground">MS DOS<span className="ml-0.5 inline-block h-5 w-2 translate-y-0.5 bg-foreground" /></span>
      <span className="text-xs text-muted-foreground">Dane, Operacje, Sprawy</span>
    </div>
  )
}

function Choice({ pwOpen, error, note }: { pwOpen?: boolean; error?: string; note?: 'expired' }) {
  return (
    <div>
      {note === 'expired' && <div className="mb-5 flex items-start gap-2 rounded-lg bg-info-muted px-3 py-2.5 text-xs leading-4 text-info-muted-foreground" role="status"><Clock className="mt-px size-3.5 shrink-0" />Sesja wygasła po 30 minutach bezczynności. Zaloguj się ponownie, a wrócisz do pracy.</div>}
      <Title />
      <h1 className="mb-6 text-2xl leading-[30px] font-semibold tracking-[-.015em] text-foreground">Zaloguj się</h1>
      <Button size="lg" className="w-full" autoFocus><MicrosoftMark />Zaloguj kontem Microsoft</Button>
      <p className="mt-2 text-xs text-muted-foreground">Użyj tego samego konta co w Teams</p>
      <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">lub</div>
      <Button size="lg" variant="outline" className="w-full" aria-expanded={!!pwOpen}><KeyRound />Użyj loginu i hasła<ChevronDown className={cn('ml-auto transition-transform', pwOpen && 'rotate-180')} /></Button>
      {pwOpen && (
        <form className="mt-4 flex flex-col gap-4" onSubmit={e => e.preventDefault()} noValidate>
          <div className="grid gap-1.5"><Label htmlFor="l-login">Firmowy e-mail lub login</Label>
            <Input id="l-login" className="h-10" defaultValue="m.wilczek" autoComplete="username" /></div>
          <div className="grid gap-1.5"><Label htmlFor="l-pw">Hasło</Label>
            <Input id="l-pw" type="password" className="h-10" aria-invalid={!!error} aria-describedby="l-pw-msg" autoComplete="current-password" />
            <div id="l-pw-msg" aria-live="polite">
              {error
                ? <p className="flex items-start gap-1.5 text-xs leading-4 text-destructive-muted-foreground"><AlertCircle className="mt-px size-3.5 shrink-0" />{error}</p>
                : <p className="text-xs text-muted-foreground">Obowiązuje hasło firmowe. Problemy z hasłem obsługuje IT.</p>}
            </div>
          </div>
          <Button size="lg" type="submit" className="w-full">Zaloguj się</Button>
        </form>
      )}
    </div>
  )
}

export const Wybor: StoryObj = {
  name: '1. Wybór metody',
  parameters: { docs: { description: { story: 'Główna droga: konto Microsoft (jak w Teams). Login i hasło schowane pod drugim przyciskiem. Pod spodem pomoc i telefon do IT dla osób bez VPN.' } } },
  render: () => <Layout><Choice /></Layout>,
}

export const SesjaWygasla: StoryObj = {
  name: '2. Sesja wygasła',
  render: () => <Layout><Choice note="expired" /></Layout>,
}

export const Haslo: StoryObj = {
  name: '3. Login i hasło: błąd',
  parameters: { docs: { description: { story: 'Błąd pod polem, z liczbą pozostałych prób. Po 3 nieudanych próbach logowanie blokuje się na 15 minut.' } } },
  render: () => <Layout><Choice pwOpen error="Nieprawidłowy login lub hasło. Zostały 2 próby, potem logowanie zablokuje się na 15 minut." /></Layout>,
}

export const Microsoft: StoryObj = {
  name: '4. Przekierowanie do Microsoft',
  render: () => (
    <Layout>
      <div className="flex flex-col items-start" role="status" aria-live="polite">
        <span className="mb-5 grid size-11 place-items-center rounded-xl bg-card shadow-[0_0_0_1px_rgba(0,0,0,.06),0_2px_6px_-2px_rgba(0,0,0,.1)]"><MicrosoftMark size={18} /></span>
        <h1 className="mb-1 text-2xl leading-[30px] font-semibold tracking-[-.015em] text-foreground">Przekierowujemy do Microsoft</h1>
        <p className="text-[13px] text-muted-foreground">Po potwierdzeniu konta wrócisz do MS DOS.</p>
        <span className="my-5 text-muted-foreground"><Spinner className="size-4" /></span>
        <Button variant="ghost" className="-ml-3">Anuluj</Button>
      </div>
    </Layout>
  ),
}

function SmsStep({ error, busy }: { error?: string; busy?: boolean }) {
  const [code, setCode] = useState(error ? '000000' : busy ? '482913' : '482')
  return (
    <div>
      <Button variant="ghost" className="mb-4 -ml-2.5"><ArrowLeft />Inna metoda</Button>
      <h1 className="mb-2 text-2xl leading-[30px] font-semibold tracking-[-.015em] text-foreground">Wpisz kod z SMS-a nr <span className="tabular-nums">12</span></h1>
      <p className="mb-5 text-[13px] leading-5 text-muted-foreground">Wysłaliśmy go na numer podany IT, kończący się na <span className="text-foreground tabular-nums">•• 482</span>.</p>
      <div className="grid gap-1.5">
        <Label>Kod z SMS-a</Label>
        <InputOTP maxLength={6} value={code} onChange={setCode} inputMode="numeric" autoComplete="one-time-code" disabled={busy} aria-invalid={!!error}>
          <InputOTPGroup><InputOTPSlot index={0} aria-invalid={!!error} /><InputOTPSlot index={1} aria-invalid={!!error} /><InputOTPSlot index={2} aria-invalid={!!error} /></InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup><InputOTPSlot index={3} aria-invalid={!!error} /><InputOTPSlot index={4} aria-invalid={!!error} /><InputOTPSlot index={5} aria-invalid={!!error} /></InputOTPGroup>
        </InputOTP>
        {error
          ? <p className="flex items-start gap-1.5 text-xs leading-4 text-destructive-muted-foreground"><AlertCircle className="mt-px size-3.5 shrink-0" />{error}</p>
          : <p className="text-xs text-muted-foreground">Kod jest ważny 5 minut. Nowy SMS unieważnia poprzedni kod.</p>}
      </div>
      <Button size="lg" className="mt-5 w-full" disabled={busy}>{busy ? <><Spinner />Sprawdzamy kod…</> : 'Potwierdź'}</Button>
      <p className="mt-4 text-[13px] text-muted-foreground">Nie dotarł? Nowy SMS za <span className="text-foreground tabular-nums">0:42</span> · wysłano 2 z 5 w tej godzinie</p>
    </div>
  )
}

export const KodSms: StoryObj = {
  name: '5. Kod SMS',
  parameters: { docs: { description: { story: 'Drugi krok po haśle. Numer SMS-a w tytule (żeby nie pomylić z poprzednim), końcówka numeru telefonu, licznik do ponownej wysyłki i limit 5 SMS-ów na godzinę.' } } },
  render: () => <Layout><SmsStep /></Layout>,
}

export const KodSmsBlad: StoryObj = {
  name: '6. Kod SMS: zły kod',
  render: () => <Layout><SmsStep error="Kod nie pasuje. Sprawdź, czy to SMS nr 12, i wpisz go ponownie." /></Layout>,
}

export const KodSmsSprawdzanie: StoryObj = {
  name: '7. Kod SMS: sprawdzanie',
  render: () => <Layout><SmsStep busy /></Layout>,
}

export const Blokada: StoryObj = {
  name: '8. Logowanie zablokowane',
  render: () => (
    <Layout>
      <div className="flex flex-col items-start" role="alert">
        <span className="mb-5 grid size-11 place-items-center rounded-xl bg-warning-muted text-warning-muted-foreground"><Lock className="size-[18px]" /></span>
        <h1 className="mb-1 text-2xl leading-[30px] font-semibold tracking-[-.015em] text-foreground">Logowanie zablokowane</h1>
        <p className="mb-5 text-[13px] text-muted-foreground">Za dużo nieudanych prób. Spróbuj ponownie o <b className="font-semibold text-foreground tabular-nums">14:47</b>.</p>
        <Button variant="outline"><ArrowLeft />Wróć do wyboru metody</Button>
      </div>
    </Layout>
  ),
}
