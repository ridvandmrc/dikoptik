import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

// Playable games, by game id. Each is loaded on demand, so a game's code is only downloaded when it is opened.
// A game without an entry here still shows the preview screen.
export const GAME_SCREENS: Readonly<Partial<Record<string, LazyExoticComponent<ComponentType>>>> = {
  'balloon-pop': lazy(() => import('../balloon-pop/components/BalloonPopGame')),
  'car-dodge': lazy(() => import('../car-dodge/components/CarDodgeGame')),
  'ring-stack': lazy(() => import('../ring-stack/components/RingStackGame')),
  'object-hunt': lazy(() => import('../object-hunt/components/ObjectHuntGame')),
  'color-sort': lazy(() => import('../color-sort/components/ColorSortGame')),
  'pipe-line': lazy(() => import('../pipe-line/components/PipeLineGame')),
}
