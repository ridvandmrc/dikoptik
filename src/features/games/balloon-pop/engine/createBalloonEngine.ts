import Phaser from 'phaser'
import { BalloonScene } from './BalloonScene'
import type { BalloonEngine, BalloonView } from './types'

// Phone screens have two or three device pixels per CSS pixel. The canvas has to match that, or it is
// stretched and looks soft. More than three would only cost speed.
const MAX_PIXEL_RATIO = 3

function measure(container: HTMLElement) {
  const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO)
  return {
    ratio,
    width: Math.max(1, Math.round(container.clientWidth * ratio)),
    height: Math.max(1, Math.round(container.clientHeight * ratio)),
  }
}

// Starts a Phaser game inside `container`. The canvas always has the container's size in device pixels, so it
// follows window resizes, rotation and full screen, and stays sharp. Everything the scene draws is measured
// in those device pixels.
export function createBalloonEngine(
  container: HTMLElement,
  backgroundColor: number,
  onPress: (id: string) => void,
): BalloonEngine {
  const scene = new BalloonScene(onPress)
  const { ratio, width, height } = measure(container)
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: container,
    // An opaque canvas draws the same on every browser. The stage color comes from the theme.
    backgroundColor,
    scale: { mode: Phaser.Scale.NONE, width, height, zoom: 1 / ratio },
    audio: { noAudio: true },
    banner: false,
    autoFocus: false,
    disableContextMenu: true,
    scene,
  })

  // Phaser skips the canvas style when the zoom is 1, so after a size change the canvas keeps its old CSS size.
  // The canvas always shows at the size of its container, whatever its drawing size is.
  const fitCanvasToContainer = () => {
    game.canvas.style.width = '100%'
    game.canvas.style.height = '100%'
  }
  fitCanvasToContainer()

  // The container can change size on its own: first layout, full screen, panels, rotation.
  const observer = new ResizeObserver(() => {
    const size = measure(container)
    game.scale.setZoom(1 / size.ratio)
    game.scale.resize(size.width, size.height)
    fitCanvasToContainer()
  })
  observer.observe(container)

  return {
    update: (view: BalloonView) => scene.applyView(view),
    destroy: () => {
      observer.disconnect()
      game.destroy(true)
    },
  }
}
