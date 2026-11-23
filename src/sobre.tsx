import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/global.css'
import { SobrePage } from '@/pages/SobrePage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SobrePage />
  </StrictMode>,
)
