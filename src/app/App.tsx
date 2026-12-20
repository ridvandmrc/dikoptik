import { BrowserRouter } from 'react-router-dom'
import { PreferencesProvider } from './providers/PreferencesProvider'
import { AppRoutes } from './routes/AppRoutes'

export function App() {
  return (
    <PreferencesProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AppRoutes />
      </BrowserRouter>
    </PreferencesProvider>
  )
}
