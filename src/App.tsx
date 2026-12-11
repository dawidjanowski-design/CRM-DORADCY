import { useEffect } from 'react'
import { AppProvider, useApp } from './store'
import { Shell } from './components/Shell'
import { ToastView } from './components/ui'
import { Login } from './screens/Login'
import { Cbu, type View } from './screens/cbu/Cbu'
import { Profil } from './screens/Profil'
import { Home, ModulePage } from './screens/Placeholder'
import { Transakcje } from './screens/Transakcje'
import { ImportHr } from './screens/ImportHr'
import { Historia } from './screens/Historia'
import { Klient } from './screens/Klient'
import { Emitent } from './screens/Emitent'
import { EmisjaFiz } from './screens/EmisjaFiz'

function Screen() {
  const { route } = useApp()
  const [a, b] = route.path.split('/')
  if (a === 'pulpit') return <Home />
  // ekrany IT (pod modułami CBU w sekcji IT) i widok pracownika „Moje dostępy”
  if (a === 'uprawnienia') return <Cbu key="it" view={(['osoby', 'role', 'zasoby', 'wnioski'].includes(b) ? b : 'osoby') as View} />
  if (a === 'moje-dostepy') return <Cbu key="self" self view={b === 'wnioski' ? 'wnioski' : 'osoby'} />
  if (a === 'profil') return <Profil />
  if (a === 'transakcje') return <Transakcje />
  if (a === 'import-hr') return <ImportHr />
  if (a === 'historia') return <Historia />
  if (a === 'klient') return <Klient />
  if (a === 'emitent') return <Emitent />
  if (a === 'emisja-fiz') return <EmisjaFiz />
  return <ModulePage path={route.path} />
}

function Root() {
  const { route } = useApp()
  const login = route.path === 'logowanie'
  useEffect(() => {
    document.title = login ? 'Zaloguj się · MS DOS' : 'MS DOS'
    document.getElementById('main')?.scrollTo(0, 0)
  }, [route.path, login])
  return (
    <>
      {login ? <Login /> : <Shell><Screen /></Shell>}
      <ToastView />
    </>
  )
}

export default function App() {
  return <AppProvider><Root /></AppProvider>
}
