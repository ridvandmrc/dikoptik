// The balloon artwork, drawn with the canvas 2D API in gray shades. The scene tints it, so the same drawing
// becomes a red, blue or yellow balloon. Everything is measured in "units"; `pixelsPerUnit` scales the drawing
// to the size it is shown at, so it is never stretched and stays sharp.
export const ART_WIDTH = 256
export const ART_HEIGHT = 300
// The balloon body inside the drawing: its center and size, and the knot below it.
export const BODY_CENTER_X = 128
export const BODY_CENTER_Y = 130
export const BODY_WIDTH = 200
export const BODY_HEIGHT = 240
export const BODY_RADIUS = BODY_HEIGHT / 2

const HALF_HEIGHT = BODY_HEIGHT / 2
const BOTTOM_WAIST = 110
const TOP_BELLY = 156
const KNOT_WIDTH = 15
const KNOT_HEIGHT = 24
const STRING_WIDTH = 3.5

function bodyPath(context: CanvasRenderingContext2D): void {
  const x = BODY_CENTER_X
  const y = BODY_CENTER_Y
  context.beginPath()
  context.moveTo(x, y + HALF_HEIGHT)
  context.bezierCurveTo(x + BOTTOM_WAIST, y + 75, x + TOP_BELLY, y - 100, x, y - HALF_HEIGHT)
  context.bezierCurveTo(x - TOP_BELLY, y - 100, x - BOTTOM_WAIST, y + 75, x, y + HALF_HEIGHT)
  context.closePath()
}

function gray(value: number, alpha = 1): string {
  const channel = Math.round(value * 255)
  return `rgba(${channel}, ${channel}, ${channel}, ${alpha})`
}

function drawBody(context: CanvasRenderingContext2D): void {
  const x = BODY_CENTER_X
  const y = BODY_CENTER_Y
  bodyPath(context)
  // Light comes from the upper left: bright in the middle, darker toward the rim.
  const shade = context.createRadialGradient(x - 48, y - 58, 6, x - 12, y - 8, 150)
  shade.addColorStop(0, gray(1))
  shade.addColorStop(0.28, gray(0.96))
  shade.addColorStop(0.62, gray(0.74))
  shade.addColorStop(0.88, gray(0.52))
  shade.addColorStop(1, gray(0.4))
  context.fillStyle = shade
  context.fill()

  // A little light bouncing back at the lower right rim gives the balloon its round, rubbery look.
  context.save()
  bodyPath(context)
  context.clip()
  const bounce = context.createRadialGradient(x + 44, y + 64, 40, x + 44, y + 64, 150)
  bounce.addColorStop(0, gray(1, 0))
  bounce.addColorStop(0.7, gray(1, 0))
  bounce.addColorStop(1, gray(1, 0.2))
  context.fillStyle = bounce
  context.fillRect(0, 0, ART_WIDTH, ART_HEIGHT)
  context.restore()
}

function drawKnotAndString(context: CanvasRenderingContext2D): void {
  const x = BODY_CENTER_X
  const knotTop = BODY_CENTER_Y + HALF_HEIGHT - 5
  context.fillStyle = gray(0.62)
  context.beginPath()
  context.moveTo(x, knotTop)
  context.quadraticCurveTo(x - KNOT_WIDTH * 0.5, knotTop + KNOT_HEIGHT * 0.5, x - KNOT_WIDTH, knotTop + KNOT_HEIGHT)
  context.quadraticCurveTo(x, knotTop + KNOT_HEIGHT * 0.7, x + KNOT_WIDTH, knotTop + KNOT_HEIGHT)
  context.quadraticCurveTo(x + KNOT_WIDTH * 0.5, knotTop + KNOT_HEIGHT * 0.5, x, knotTop)
  context.closePath()
  context.fill()

  const stringTop = knotTop + KNOT_HEIGHT - 2
  context.strokeStyle = gray(0.85)
  context.lineWidth = STRING_WIDTH
  context.lineCap = 'round'
  context.beginPath()
  context.moveTo(x, stringTop)
  context.bezierCurveTo(x + 12, stringTop + 8, x - 12, stringTop + 14, x + 2, stringTop + 22)
  context.stroke()
}

export function drawBalloon(canvas: HTMLCanvasElement, pixelsPerUnit: number): void {
  const context = canvas.getContext('2d')
  if (!context) return
  context.setTransform(1, 0, 0, 1, 0, 0)
  context.clearRect(0, 0, canvas.width, canvas.height)
  context.scale(pixelsPerUnit, pixelsPerUnit)
  drawBody(context)
  drawKnotAndString(context)
}
