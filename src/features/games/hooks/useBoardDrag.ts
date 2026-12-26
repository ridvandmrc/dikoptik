import { useRef, useState, type PointerEvent, type RefObject } from 'react'

export interface Point {
  x: number
  y: number
}

// Movement, in screen pixels, after which a press counts as a drag and no longer as a click.
const DRAG_THRESHOLD = 8

interface ActiveDrag<Item> {
  item: Item
  point: Point
}

interface BoardDrag<Item> {
  // The dragged item and where it is on the drawing, or null.
  drag: ActiveDrag<Item> | null
  // Spread onto anything that can be dragged onto the board, inside or outside the drawing.
  bind: (item: Item) => {
    onPointerDown: (event: PointerEvent<Element>) => void
    onPointerMove: (event: PointerEvent<Element>) => void
    onPointerUp: (event: PointerEvent<Element>) => void
    onPointerCancel: () => void
  }
  // True right after a drag, so the click that follows it can be ignored.
  wasDragged: () => boolean
}

// Mouse, touch and pen dragging onto an SVG board, with pointer events.
export function useBoardDrag<Item>(
  boardRef: RefObject<SVGSVGElement | null>,
  onDrop: (item: Item, point: Point) => void,
): BoardDrag<Item> {
  const [drag, setDrag] = useState<ActiveDrag<Item> | null>(null)
  const start = useRef<Point>({ x: 0, y: 0 })
  const moved = useRef(false)

  const toBoardPoint = (event: PointerEvent<Element>): Point | null => {
    const matrix = boardRef.current?.getScreenCTM()
    if (!matrix) return null
    return new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
  }

  return {
    drag,
    bind: (item) => ({
      onPointerDown: (event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        start.current = { x: event.clientX, y: event.clientY }
        moved.current = false
      },
      onPointerMove: (event) => {
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
        const distance = Math.hypot(event.clientX - start.current.x, event.clientY - start.current.y)
        if (!moved.current && distance < DRAG_THRESHOLD) return
        moved.current = true
        const point = toBoardPoint(event)
        if (point) setDrag({ item, point })
      },
      onPointerUp: (event) => {
        const point = moved.current ? toBoardPoint(event) : null
        setDrag(null)
        if (point) onDrop(item, point)
      },
      onPointerCancel: () => setDrag(null),
    }),
    wasDragged: () => moved.current,
  }
}
