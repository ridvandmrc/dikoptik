import { useEffect, useRef } from 'react'
import { useTranslation } from '../../../../hooks/useTranslation'
import type { LensColor } from '../../../../types/glasses'
import { COLOR_LABEL_KEYS } from '../../../glasses/utils/labels'
import type { BalloonSpec } from '../logic/types'

interface BalloonA11yListProps {
  balloons: readonly BalloonSpec[]
  poppedIds: readonly string[]
  targetColor: LensColor
  focusRequest: { id: string; seq: number } | null
  onPress: (id: string) => void
  onHighlight: (id: string | null) => void
}

// The canvas cannot be read by a screen reader or reached with the keyboard, so every balloon also exists
// here as a real (visually hidden) button. Focusing one highlights its balloon on the canvas.
export function BalloonA11yList({
  balloons,
  poppedIds,
  targetColor,
  focusRequest,
  onPress,
  onHighlight,
}: BalloonA11yListProps) {
  const { t } = useTranslation()
  const buttons = useRef(new Map<string, HTMLButtonElement>())

  useEffect(() => {
    if (focusRequest) buttons.current.get(focusRequest.id)?.focus()
  }, [focusRequest])

  const remaining = balloons.filter((balloon) => !poppedIds.includes(balloon.id))

  return (
    <ul className="visually-hidden" aria-label={t('balloonPop.list.label')}>
      {remaining.map((balloon) => (
        <li key={balloon.id}>
          <button
            type="button"
            ref={(element) => {
              if (element) buttons.current.set(balloon.id, element)
              else buttons.current.delete(balloon.id)
            }}
            onClick={() => onPress(balloon.id)}
            onFocus={() => onHighlight(balloon.id)}
            onBlur={() => onHighlight(null)}
          >
            {balloon.kind === 'target'
              ? t('balloonPop.balloon.target', { value: balloon.value ?? 0, color: t(COLOR_LABEL_KEYS[targetColor]) })
              : t('balloonPop.balloon.distractor')}
          </button>
        </li>
      ))}
    </ul>
  )
}
