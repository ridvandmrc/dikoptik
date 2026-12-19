import type { BarWidth, FilterPair, Level } from '../../../types/glasses'
import styles from './ReadingBars.module.scss'

export interface ReadingBarsProps {
  pair: FilterPair
  width: BarWidth
  opacity: Level
}

// Vertical bars that repeat as: red, clear, second lens color, clear. They only cover a game stage.
export function ReadingBars({ pair, width, opacity }: ReadingBarsProps) {
  return <div aria-hidden="true" className={styles.bars} data-pair={pair} data-width={width} data-opacity={opacity} />
}
