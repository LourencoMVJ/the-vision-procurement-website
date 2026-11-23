import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/global.css'
import { ContactoPage } from '@/pages/ContactoPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ContactoPage />
  </StrictMode>,
)
