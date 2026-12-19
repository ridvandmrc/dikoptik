import { ArrowRight, Hourglass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../../app/routes/paths'
import { Badge } from '../../../components/common/Badge'
import { Icon } from '../../../components/common/Icon'
import { useTranslation } from '../../../hooks/useTranslation'
import type { Category } from '../../games/types/game'
import styles from './CategoryTile.module.scss'

interface CategoryTileProps {
  category: Category
}

// An available category is one big link (the title link stretches over the card).
// A coming-soon category is plain content with a text badge.
export function CategoryTile({ category }: CategoryTileProps) {
  const { t } = useTranslation()
  const title = t(category.titleKey)
  const isAvailable = category.status === 'available'

  return (
    <article className={`${styles.tile} ${isAvailable ? styles.available : styles.locked}`}>
      <div className={styles.icon}>
        <Icon icon={category.icon} size="xl" />
      </div>
      <h3 className={styles.title}>
        {isAvailable ? (
          <Link to={ROUTES.visualGames} className={styles.link}>
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      <p className={styles.description}>{t(category.descriptionKey)}</p>
      <div className={styles.footer}>
        {isAvailable ? (
          <span className={styles.cue} aria-hidden="true">
            <Icon icon={ArrowRight} />
          </span>
        ) : (
          <Badge tone="warning" icon={Hourglass}>
            {t('games.status.comingSoon')}
          </Badge>
        )}
      </div>
    </article>
  )
}
