import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { LocaleProvider } from './lib/i18n.tsx'
import { RouterProvider } from './lib/router.tsx'
import { ThemeProvider } from './lib/theme.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <LocaleProvider>
        <RouterProvider>
          <App />
        </RouterProvider>
      </LocaleProvider>
    </ThemeProvider>
  </StrictMode>,
)
