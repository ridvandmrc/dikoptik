import { BrowserRouter } from 'react-router-dom'
import { PreferencesProvider } from './providers/PreferencesProvider'
import { AppRoutes } from './routes/AppRoutes'

export function App() {
  return (
    <PreferencesProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </PreferencesProvider>
  )
}
