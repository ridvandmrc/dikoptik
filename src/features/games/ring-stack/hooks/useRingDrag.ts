import { useState, type PointerEvent } from 'react'
import type { Point } from '../logic/board'

interface RingDrag {
  // Where the dragged ring is, or null when it is not being dragged.
  point: Point | null
  handlers: {
    onPointerDown: (event: PointerEvent<SVGGElement>) => void
    onPointerMove: (event: PointerEvent<SVGGElement>) => void
    onPointerUp: (event: PointerEvent<SVGGElement>) => void
    onPointerCancel: () => void
  }
}

// Turns a position on screen into a position on the drawing.
function toBoardPoint(event: PointerEvent<SVGGElement>): Point | null {
  const matrix = event.currentTarget.ownerSVGElement?.getScreenCTM()
  if (!matrix) return null
  return new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
}

// Mouse, touch and pen dragging of the current ring, with pointer events.
export function useRingDrag(onRelease: (point: Point) => void): RingDrag {
  const [point, setPoint] = useState<Point | null>(null)

  return {
    point,
    handlers: {
      onPointerDown: (event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        setPoint(toBoardPoint(event))
      },
      onPointerMove: (event) => {
        if (point) setPoint(toBoardPoint(event))
      },
      onPointerUp: (event) => {
        const released = point && toBoardPoint(event)
        setPoint(null)
        if (released) onRelease(released)
      },
      onPointerCancel: () => setPoint(null),
    },
  }
}
