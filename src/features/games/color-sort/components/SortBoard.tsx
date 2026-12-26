import type { RefObject } from 'react'
import { useTranslation } from '../../../../hooks/useTranslation'
import { useEyeLevels } from '../../hooks/useEyeLevels'
import type { useBoardDrag } from '../../hooks/useBoardDrag'
import {
  BASKET_HEIGHT,
  BASKET_X,
  BOARD_HEIGHT,
  BOARD_WIDTH,
  FRUIT_COLORS,
  getBasketAt,
  type Fruit,
  type FruitColor,
  type SortState,
} from '../logic/sort'
import { COLOR_KEYS } from '../utils/labels'
import { FruitShape } from './FruitShape'
import styles from './ColorSortGame.module.scss'

interface SortBoardProps {
  boardRef: RefObject<SVGSVGElement | null>
  sort: SortState
  drag: ReturnType<typeof useBoardDrag<Fruit>>
}

// The drawing of the game. Keyboard users sort the circled fruit with the buttons under it.
export function SortBoard({ boardRef, sort, drag: { drag, bind } }: SortBoardProps) {
  const { t } = useTranslation()
  const eye = useEyeLevels()
  const eyeFor = (color: FruitColor) => (color === 'red' ? eye.red : eye.other)
  const hovered = drag && getBasketAt(drag.point)
  const next = sort.pile.at(-1)
  const last = sort.sorted.at(-1)

  return (
    <svg ref={boardRef} className={styles.board} viewBox={`0 0 ${BOARD_WIDTH} ${BOARD_HEIGHT}`} aria-hidden="true">
      {FRUIT_COLORS.map((color, index) => {
        const count = sort.sorted.filter((sorted) => sorted === color).length
        return (
          <g key={color} transform={`translate(${BASKET_X} ${index * BASKET_HEIGHT + BASKET_HEIGHT / 2})`}>
            <g className={styles.paint} data-color={color} {...eyeFor(color)}>
              <g key={count} className={count > 0 ? styles.bounce : undefined}>
                <path className={styles.basket} data-hovered={hovered === color} d="M-52-22 H52 L38 46 H-38 Z" />
                <g transform="translate(0 -30) scale(0.8)">
                  <FruitShape color={color} />
                </g>
              </g>
            </g>
            <text className={styles.label} y="16">
              {t(COLOR_KEYS[color])}
            </text>
            <text className={styles.label} y="38">
              {count}
            </text>
          </g>
        )
      })}
      {sort.pile.map((fruit) => (
        <g
          key={fruit.id}
          className={styles.fruit}
          data-lifted={drag?.item.id === fruit.id}
          transform={`translate(${fruit.x} ${fruit.y}) rotate(${fruit.tilt})`}
          {...bind(fruit)}
        >
          <g className={styles.paint} data-color={fruit.color} {...eyeFor(fruit.color)}>
            <FruitShape color={fruit.color} />
          </g>
          {fruit.id === next?.id && <circle className={styles.marker} r="38" />}
        </g>
      ))}
      {last && (
        // The key replays the burst for every fruit that reaches a basket.
        <circle
          key={sort.sorted.length}
          className={styles.spark}
          cx={BASKET_X}
          cy={FRUIT_COLORS.indexOf(last) * BASKET_HEIGHT + BASKET_HEIGHT / 2}
          r="50"
        />
      )}
      {drag && (
        <g className={styles.flying} transform={`translate(${drag.point.x} ${drag.point.y}) scale(1.4)`}>
          <g className={styles.paint} data-color={drag.item.color} {...eyeFor(drag.item.color)}>
            <FruitShape color={drag.item.color} />
          </g>
        </g>
      )}
    </svg>
  )
}
