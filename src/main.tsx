import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/colors.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/app.css'
import './styles/table.css'
import './styles/login.css'
import './styles/record.css'

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
