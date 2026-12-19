import { Play } from 'lucide-react'
import { useId } from 'react'
import { SpeakButton } from '../../../components/accessibility/SpeakButton'
import { getGamePath } from '../../../app/routes/paths'
import { ButtonLink } from '../../../components/common/ButtonLink'
import { Icon } from '../../../components/common/Icon'
import { useTranslation } from '../../../hooks/useTranslation'
import type { Game } from '../types/game'
import { DifficultyLevel } from './DifficultyLevel'
import { GameThumbnail } from './GameThumbnail'
import styles from './GameCard.module.scss'

interface GameCardProps {
  game: Game
}

export function GameCard({ game }: GameCardProps) {
  const { t } = useTranslation()
  const titleId = useId()
  const title = t(game.titleKey)
  const summary = t(game.summaryKey)

  return (
    <article aria-labelledby={titleId} className={styles.card}>
      <GameThumbnail game={game} />
      <h3 id={titleId} className={styles.title}>
        {title}
      </h3>
      <p>{summary}</p>
      <DifficultyLevel difficulty={game.difficulty} />
      <div className={styles.actions}>
        <SpeakButton text={`${title}. ${summary}`} />
        <ButtonLink to={getGamePath(game.id)}>
          <Icon icon={Play} size="sm" />
          {t('games.play')}
          <span className="visually-hidden"> {title}</span>
        </ButtonLink>
      </div>
    </article>
  )
}
