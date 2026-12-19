import { MAX_LEVEL, type Level, type LensColor } from '../../../types/glasses'
import type { StimulusShape } from '../utils/labels'
import styles from './EyeStimulus.module.scss'

interface EyeStimulusProps {
  color: LensColor
  shape: StimulusShape
  brightness?: Level
  contrast?: Level
}

// A decorative test shape. Brightness and contrast are design-token levels set through data attributes.
export function EyeStimulus({ color, shape, brightness = MAX_LEVEL, contrast = MAX_LEVEL }: EyeStimulusProps) {
  return (
    <span
      aria-hidden="true"
      className={styles.stimulus}
      data-color={color}
      data-shape={shape}
      data-brightness={brightness}
      data-contrast={contrast}
    />
  )
}
