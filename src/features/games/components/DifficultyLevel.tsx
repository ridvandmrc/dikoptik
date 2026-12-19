import { useTranslation } from '../../../hooks/useTranslation'
import type { Difficulty } from '../types/game'
import styles from './DifficultyLevel.module.scss'

const LEVELS: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 3 }
const BARS = [1, 2, 3] as const

interface DifficultyLevelProps {
  difficulty: Difficulty
}

// Shown as filled bars and as a word, so the level never depends on color alone.
export function DifficultyLevel({ difficulty }: DifficultyLevelProps) {
  const { t } = useTranslation()
  const level = LEVELS[difficulty]

  return (
    <p className={styles.level}>
      <span className={styles.bars} aria-hidden="true">
        {BARS.map((bar) => (
          <span key={bar} className={`${styles.bar} ${bar <= level ? styles.filled : ''}`} />
        ))}
      </span>
      <span>
        <span className="visually-hidden">{t('games.difficulty.label')}: </span>
        {t(`games.difficulty.${difficulty}`)}
      </span>
    </p>
  )
}
