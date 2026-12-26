import type { RefObject } from 'react'
import { useEyeLevels } from '../../hooks/useEyeLevels'
import {
  CELL,
  getNextSlot,
  getRoutePath,
  getShapePath,
  getSlotOrigin,
  MARGIN,
  type PipeState,
  type Shape,
} from '../logic/pipes'
import { Pipe } from './Pipe'
import styles from './PipeLineGame.module.scss'

interface PipeBoardProps {
  boardRef: RefObject<SVGSVGElement | null>
  pipes: PipeState
  drag: { item: Shape; point: { x: number; y: number } } | null
  onFlowEnd: () => void
}

// Empty places are faint and seen by one eye; the pieces that fill them are seen by the other.
export function PipeBoard({ boardRef, pipes, drag, onFlowEnd }: PipeBoardProps) {
  const eye = useEyeLevels()
  const next = getNextSlot(pipes)
  const width = pipes.columns * CELL + MARGIN * 2
  const height = pipes.rows * CELL
  const [first] = pipes.slots
  const last = pipes.slots[pipes.slots.length - 1]
  const sourceY = getSlotOrigin(first).y + CELL / 2
  const tankY = getSlotOrigin(last).y + CELL / 2
  const water = { className: styles.paint, 'data-color': eye.otherColor, ...eye.other }

  return (
    <svg ref={boardRef} className={styles.board} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      {Array.from({ length: pipes.columns * pipes.rows }, (_, cell) => (
        <circle
          key={cell}
          className={styles.dot}
          cx={MARGIN + (cell % pipes.columns) * CELL + CELL / 2}
          cy={Math.floor(cell / pipes.columns) * CELL + CELL / 2}
          r="3"
        />
      ))}
      <g {...water}>
        <Pipe d={`M0 ${sourceY} H${MARGIN}`} />
        <circle cx="16" cy={sourceY} r="17" fill="currentColor" />
        <Pipe d={`M${width - MARGIN} ${tankY} H${width}`} />
        <rect x={width - 30} y={tankY - 28} width="28" height="56" rx="8" fill="currentColor" />
      </g>
      {pipes.slots.map((slot, index) => {
        const { x, y } = getSlotOrigin(slot)
        const filled = pipes.filled.includes(index)
        return (
          <g key={index} transform={`translate(${x} ${y})`}>
            {filled ? (
              <g className={styles.placed}>
                <g className={styles.paint} data-color="red" {...eye.red}>
                  <Pipe d={getShapePath(slot.shape)} />
                </g>
              </g>
            ) : (
              <g {...water}>
                <g className={styles.ghost}>
                  <Pipe d={getShapePath(slot.shape)} />
                </g>
              </g>
            )}
            {index === next && <rect className={styles.marker} x="3" y="3" width={CELL - 6} height={CELL - 6} rx="12" />}
          </g>
        )
      })}
      {next === null && (
        <g {...water}>
          <path className={styles.flow} d={getRoutePath(pipes.slots)} pathLength="1" onAnimationEnd={onFlowEnd} />
        </g>
      )}
      {drag && (
        <g className={styles.flying} transform={`translate(${drag.point.x - CELL / 2} ${drag.point.y - CELL / 2})`}>
          <g className={styles.paint} data-color="red" {...eye.red}>
            <Pipe d={getShapePath(drag.item)} />
          </g>
        </g>
      )}
    </svg>
  )
}
