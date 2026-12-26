import type { ReactNode } from 'react'
import styles from './StagePanel.module.scss'

interface StagePanelProps {
  // Shapes meant for one eye need a dark background; the lens check uses a white one, and games take the color of the theme.
  tone?: 'dark' | 'light' | 'theme'
  // A game fills the whole panel instead of centering a few shapes.
  fill?: boolean
  children: ReactNode
}

// The play area for the game screen, the settings previews and the calibration checks.
export function StagePanel({ tone = 'dark', fill = false, children }: StagePanelProps) {
  return (
    <div className={styles.panel} data-tone={tone} data-fill={fill}>
      {children}
    </div>
  )
}
