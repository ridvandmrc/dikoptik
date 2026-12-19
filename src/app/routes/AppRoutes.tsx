import { Navigate, Route, Routes } from 'react-router-dom'
import { LoginPage } from '../../features/auth/pages/LoginPage'
import { RegisterPage } from '../../features/auth/pages/RegisterPage'
import { DashboardPage } from '../../features/dashboard/pages/DashboardPage'
import { GamePlayPage } from '../../features/games/pages/GamePlayPage'
import { GamesPage } from '../../features/games/pages/GamesPage'
import { CalibrationPage } from '../../features/glasses/pages/CalibrationPage'
import { GlassesSettingsPage } from '../../features/glasses/pages/GlassesSettingsPage'
import { NotFoundPage } from '../../features/not-found/NotFoundPage'
import { ProfilePage } from '../../features/profile/pages/ProfilePage'
import { AccessibilitySettingsPage } from '../../features/settings/pages/AccessibilitySettingsPage'
import { AppLayout } from '../layouts/AppLayout'
import { AuthLayout } from '../layouts/AuthLayout'
import { ROUTES } from './paths'
import { ProtectedRoute, PublicOnlyRoute } from './RouteGuards'

// All route definitions live here.
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicOnlyRoute />}>
        <Route element={<AuthLayout />}>
          <Route path={ROUTES.login} element={<LoginPage />} />
          <Route path={ROUTES.register} element={<RegisterPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path={ROUTES.dashboard} element={<DashboardPage />} />
          <Route path={ROUTES.visualGames} element={<GamesPage />} />
          <Route path={ROUTES.visualGame} element={<GamePlayPage />} />
          <Route path={ROUTES.profile} element={<ProfilePage />} />
          <Route path={ROUTES.accessibilitySettings} element={<AccessibilitySettingsPage />} />
          <Route path={ROUTES.glassesSettings} element={<GlassesSettingsPage />} />
          <Route path={ROUTES.glassesCalibration} element={<CalibrationPage />} />
        </Route>
      </Route>

      <Route path={ROUTES.root} element={<Navigate to={ROUTES.dashboard} replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
