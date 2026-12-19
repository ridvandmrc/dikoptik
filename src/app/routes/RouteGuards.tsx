import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { getRedirectTarget } from '../../features/auth/utils/redirect'
import { useAuthStore } from '../../store/authStore'
import { ROUTES } from './paths'

// Authenticated routes: visitors without a session are sent to login and returned afterwards.
export function ProtectedRoute() {
  const user = useAuthStore((state) => state.currentUser)
  const location = useLocation()

  if (!user) return <Navigate to={ROUTES.login} replace state={{ from: location.pathname }} />
  return <Outlet />
}

// Login and registration: signed-in users are sent on to where they were headed, or the dashboard.
export function PublicOnlyRoute() {
  const user = useAuthStore((state) => state.currentUser)
  const location = useLocation()

  if (user) return <Navigate to={getRedirectTarget(location.state)} replace />
  return <Outlet />
}
