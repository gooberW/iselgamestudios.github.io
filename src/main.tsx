import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './igs.css'
import App from './App.tsx'
import { ThemeProvider } from './controllers/ThemeController.tsx'
import { LangProvider } from './controllers/LangController.tsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <LangProvider>
          <App />
        </LangProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
