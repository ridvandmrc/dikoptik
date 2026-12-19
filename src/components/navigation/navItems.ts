import { Accessibility, Gamepad2, Glasses, LayoutDashboard, UserRound, type LucideIcon } from 'lucide-react'
import { ROUTES, type AppPath } from '../../app/routes/paths'
import type { TranslationKey } from '../../i18n/translate'

export interface NavItem {
  path: AppPath
  labelKey: TranslationKey
  icon: LucideIcon
}

export const NAV_ITEMS: readonly NavItem[] = [
  { path: ROUTES.dashboard, labelKey: 'nav.dashboard', icon: LayoutDashboard },
  { path: ROUTES.visualGames, labelKey: 'nav.visualGames', icon: Gamepad2 },
  { path: ROUTES.glassesSettings, labelKey: 'nav.glasses', icon: Glasses },
  { path: ROUTES.profile, labelKey: 'nav.profile', icon: UserRound },
  { path: ROUTES.accessibilitySettings, labelKey: 'nav.accessibility', icon: Accessibility },
]
