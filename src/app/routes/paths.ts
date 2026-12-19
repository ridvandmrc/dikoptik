export const ROUTES = {
  root: '/',
  login: '/login',
  register: '/register',
  dashboard: '/dashboard',
  visualGames: '/visual-games',
  visualGame: '/visual-games/:gameId',
  profile: '/profile',
  accessibilitySettings: '/settings/accessibility',
  glassesSettings: '/settings/glasses',
  glassesCalibration: '/settings/glasses/calibration',
} as const

export type AppPath = (typeof ROUTES)[keyof typeof ROUTES]

export const getGamePath = (gameId: string): string => `${ROUTES.visualGames}/${gameId}`
