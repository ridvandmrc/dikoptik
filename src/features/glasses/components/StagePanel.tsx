import type { ReactNode } from 'react'
import { ReadingBars, type ReadingBarsProps } from './ReadingBars'
import styles from './StagePanel.module.scss'

interface StagePanelProps {
  // Shapes meant for one eye need a dark background; the lens check uses a white one.
  tone?: 'dark' | 'light'
  // When set, the reading bars are drawn over the panel.
  bars?: ReadingBarsProps | null
  children: ReactNode
}

// The play area for the game screen, the settings previews and the calibration checks.
export function StagePanel({ tone = 'dark', bars = null, children }: StagePanelProps) {
  return (
    <div className={styles.panel} data-tone={tone}>
      {children}
      {bars && <ReadingBars {...bars} />}
    </div>
  )
}
