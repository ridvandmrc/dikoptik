// The game colors come from the shared design tokens (`--game-*`) so the games, the reading bars and the
// glasses setup always agree. Read once from the page when a game starts.
export interface GamePalette {
  red: number
  blue: number
  green: number
  cyan: number
  yellow: number
  purple: number
  orange: number
  white: number
  // Text color of the current theme: the focus ring uses it, so it shows on a light and on a dark stage.
  ink: number
  stage: number
  black: number
  fontFamily: string
}

function readColor(styles: CSSStyleDeclaration, name: string): number {
  const raw = styles.getPropertyValue(name).trim().replace('#', '')
  // The build may shorten #ffffff to #fff, so a three-digit color is expanded first.
  const hex = raw.length === 3 ? [...raw].map((digit) => digit + digit).join('') : raw
  const value = Number.parseInt(hex, 16)
  return Number.isNaN(value) ? 0 : value
}

export function readGamePalette(): GamePalette {
  const styles = getComputedStyle(document.documentElement)
  return {
    red: readColor(styles, '--game-red'),
    blue: readColor(styles, '--game-blue'),
    green: readColor(styles, '--game-green'),
    cyan: readColor(styles, '--game-cyan'),
    yellow: readColor(styles, '--game-yellow'),
    purple: readColor(styles, '--game-purple'),
    orange: readColor(styles, '--game-orange'),
    white: readColor(styles, '--game-white'),
    ink: readColor(styles, '--color-text-primary'),
    stage: readColor(styles, '--color-game-stage'),
    black: readColor(styles, '--game-black'),
    fontFamily: styles.getPropertyValue('--font-family-base').trim(),
  }
}
