import { useGlassesStore } from '../../store/glassesStore'
import { useSettingsStore } from '../../store/settingsStore'
import styles from './ReadingBars.module.scss'

// Vertical bars over the whole page that repeat as: red, clear, second lens color, clear.
export function ReadingBars() {
  const { enabled, width, opacity } = useSettingsStore((state) => state.readingBars)
  const pair = useGlassesStore((state) => state.filterPair)

  if (!enabled) return null

  return <div aria-hidden="true" className={styles.bars} data-pair={pair} data-width={width} data-opacity={opacity} />
}
