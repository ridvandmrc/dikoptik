import { AsyncContent } from '../../../components/common/AsyncContent'
import { PageHeading } from '../../../components/common/PageHeading'
import { useAsyncResource } from '../../../hooks/useAsyncResource'
import { useTranslation } from '../../../hooks/useTranslation'
import { GameCard } from '../components/GameCard'
import { mockGamesService } from '../services/gamesService'
import styles from './GamesPage.module.scss'

const loadVisualGames = () => mockGamesService.getGames('visual')

export function GamesPage() {
  const { t } = useTranslation()
  const games = useAsyncResource(loadVisualGames)

  return (
    <div className={styles.page}>
      <PageHeading title={t('category.visual.title')} subtitle={t('visualGames.subtitle')} />
      <AsyncContent resource={games}>
        {(items) =>
          items.length === 0 ? (
            <p>{t('games.empty')}</p>
          ) : (
            <ul className={styles.grid}>
              {items.map((game) => (
                <li key={game.id}>
                  <GameCard game={game} />
                </li>
              ))}
            </ul>
          )
        }
      </AsyncContent>
    </div>
  )
}
