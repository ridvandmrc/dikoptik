import { useTranslation } from '../../../../hooks/useTranslation'
import type { TranslationKey } from '../../../../i18n/translate'
import type { useBoardDrag } from '../../hooks/useBoardDrag'
import { useEyeLevels } from '../../hooks/useEyeLevels'
import { CELL, getRemaining, getShapePath, SHAPES, type PipeState, type Shape } from '../logic/pipes'
import { Pipe } from './Pipe'
import styles from './PipeLineGame.module.scss'

const SHAPE_KEYS: Readonly<Record<Shape, TranslationKey>> = {
  horizontal: 'pipeLine.shape.horizontal',
  vertical: 'pipeLine.shape.vertical',
  leftTop: 'pipeLine.shape.leftTop',
  leftBottom: 'pipeLine.shape.leftBottom',
  rightTop: 'pipeLine.shape.rightTop',
  rightBottom: 'pipeLine.shape.rightBottom',
}

interface PipeTrayProps {
  pipes: PipeState
  drag: ReturnType<typeof useBoardDrag<Shape>>
  onPick: (shape: Shape) => void
}

// The spare pipes. Drag one onto the board, or press it to fit it into the marked place.
export function PipeTray({ pipes, drag, onPick }: PipeTrayProps) {
  const { t } = useTranslation()
  const eye = useEyeLevels()

  return (
    <div className={styles.tray}>
      {SHAPES.map((shape) => {
        const count = getRemaining(pipes, shape)
        return (
          <button
            key={shape}
            type="button"
            className={styles.piece}
            aria-label={t('pipeLine.piece', { shape: t(SHAPE_KEYS[shape]), count })}
            aria-disabled={count === 0}
            {...(count > 0 ? drag.bind(shape) : {})}
            onClick={() => {
              if (count > 0 && !drag.wasDragged()) onPick(shape)
            }}
          >
            <svg viewBox={`0 0 ${CELL} ${CELL}`} aria-hidden="true">
              <g className={styles.paint} data-color="red" {...eye.red}>
                <Pipe d={getShapePath(shape)} />
              </g>
            </svg>
            <span aria-hidden="true">{count}</span>
          </button>
        )
      })}
    </div>
  )
}
