import { ROUTES } from '../../../app/routes/paths'
import { isRecord } from '../../../utils/guards'

// Only in-app paths are accepted, so a crafted link cannot send the user to another site.
export function getRedirectTarget(locationState: unknown): string {
  if (!isRecord(locationState)) return ROUTES.dashboard
  const { from } = locationState
  if (typeof from === 'string' && from.startsWith('/') && !from.startsWith('//')) return from
  return ROUTES.dashboard
}
