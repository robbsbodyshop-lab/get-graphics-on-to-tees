import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './design/noslabz/tokens.css'
import './design/noslabz/bundle.css'
import './App.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

if ('serviceWorker' in navigator && import.meta.env.PROD) navigator.serviceWorker.register('./sw.js')
