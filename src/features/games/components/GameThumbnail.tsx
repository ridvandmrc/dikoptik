import { Icon } from '../../../components/common/Icon'
import type { Game } from '../types/game'
import styles from './GameThumbnail.module.scss'

interface GameThumbnailProps {
  game: Game
}

// Decorative: the game title is always shown next to it, so it is hidden from assistive technology.
export function GameThumbnail({ game }: GameThumbnailProps) {
  return (
    <div className={`${styles.thumbnail} ${styles[game.thumbnailTone]}`} aria-hidden="true">
      <Icon icon={game.thumbnailIcon} size="xl" />
    </div>
  )
}
