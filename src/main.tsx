import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app/App'
import { useSettingsStore } from './store/settingsStore'
import { applyPreferences } from './utils/applyPreferences'
import './styles/main.scss'

const container = document.getElementById('root')
if (!container) throw new Error('The #root element is missing from index.html.')

// Apply saved preferences before the first render so the page never flashes the wrong theme.
applyPreferences(useSettingsStore.getState())

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
