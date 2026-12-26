import { useEyeLevels } from '../../hooks/useEyeLevels'
import type { useRingDrag } from '../hooks/useRingDrag'
import { BASE_Y, BOARD_HEIGHT, BOARD_WIDTH, COLUMN_WIDTH, getPegAt, getPegX, PEG_TOP, type Point } from '../logic/board'
import { RING_COLORS, type RingColor } from '../logic/colors'
import { Peg } from './Peg'
import { Ring } from './Ring'
import styles from './RingStackGame.module.scss'

interface RingBoardProps {
  current: RingColor | undefined
  placed: readonly RingColor[]
  mistakes: number
  position: Point
  drag: ReturnType<typeof useRingDrag>
}

// The drawing of the game. Keyboard and screen reader users play with the buttons under it.
export function RingBoard({ current, placed, mistakes, position: falling, drag }: RingBoardProps) {
  const eye = useEyeLevels()
  const { point, handlers } = drag
  const eyeFor = (color: RingColor) => (color === 'red' ? eye.red : eye.other)
  const hovered = point && getPegAt(point)
  const last = placed.at(-1)
  const position = point ?? falling

  return (
    <svg className={styles.board} viewBox={`0 0 ${BOARD_WIDTH} ${BOARD_HEIGHT}`} aria-hidden="true">
      {RING_COLORS.map((peg, index) => (
        <g key={peg}>
          {hovered === peg && (
            <rect
              className={styles.target}
              x={COLUMN_WIDTH * index + 4}
              y={PEG_TOP - 20}
              width={COLUMN_WIDTH - 8}
              height={BOARD_HEIGHT - PEG_TOP + 16}
              rx="20"
            />
          )}
          <g className={styles.ring} data-color={peg} {...eyeFor(peg)}>
            <Peg x={getPegX(index)} count={placed.filter((color) => color === peg).length} />
          </g>
        </g>
      ))}
      {last && (
        // The key replays the burst for every ring that lands.
        <circle
          key={placed.length}
          className={styles.spark}
          cx={getPegX(RING_COLORS.indexOf(last))}
          cy={BASE_Y - 60}
          r="55"
        />
      )}
      {current && (
        // Changing the key on a mistake replays the shake.
        <g key={`${placed.length}-${mistakes}`} className={mistakes > 0 ? styles.shake : undefined}>
          <g className={styles.held} data-dragging={Boolean(point)} {...handlers}>
            <g transform={`translate(${position.x} ${position.y}) scale(1.35)`}>
              <g className={styles.ring} data-color={current} {...eyeFor(current)}>
                {/* A generous invisible area, so a moving ring is easy to catch. */}
                <ellipse rx="64" ry="42" fill="transparent" />
                <Ring />
              </g>
            </g>
          </g>
        </g>
      )}
    </svg>
  )
}
