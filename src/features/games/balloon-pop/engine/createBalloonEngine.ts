import Phaser from 'phaser'
import { BalloonScene } from './BalloonScene'
import type { BalloonEngine, BalloonView } from './types'

// Starts a Phaser game inside `container`. The canvas always fills the container, so the game resizes with it
// (window resizes, rotation, full screen).
export function createBalloonEngine(container: HTMLElement, onPress: (id: string) => void): BalloonEngine {
  const scene = new BalloonScene(onPress)
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: container,
    transparent: true,
    scale: { mode: Phaser.Scale.RESIZE, width: '100%', height: '100%' },
    audio: { noAudio: true },
    banner: false,
    autoFocus: false,
    disableContextMenu: true,
    scene,
  })

  // Phaser only watches the window. The container can also change size on its own (full screen, panels).
  const observer = new ResizeObserver(() => game.scale.refresh())
  observer.observe(container)

  return {
    update: (view: BalloonView) => scene.applyView(view),
    destroy: () => {
      observer.disconnect()
      game.destroy(true)
    },
  }
}
