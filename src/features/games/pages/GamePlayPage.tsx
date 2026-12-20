import { useCallback } from 'react'
import { useParams } from 'react-router-dom'
import { ROUTES } from '../../../app/routes/paths'
import { AsyncContent } from '../../../components/common/AsyncContent'
import { ButtonLink } from '../../../components/common/ButtonLink'
import { PageHeading } from '../../../components/common/PageHeading'
import { useAsyncResource } from '../../../hooks/useAsyncResource'
import { useTranslation } from '../../../hooks/useTranslation'
import { GameStage } from '../components/GameStage'
import { GAME_SCREENS } from '../data/gameScreens'
import { mockGamesService } from '../services/gamesService'
import styles from './GamePlayPage.module.scss'

export function GamePlayPage() {
  const { t } = useTranslation()
  const { gameId = '' } = useParams()
  const loadGame = useCallback(() => mockGamesService.getGame(gameId), [gameId])
  const game = useAsyncResource(loadGame)

  return (
    <div className={styles.page}>
      <AsyncContent resource={game}>
        {(found) =>
          found ? (
            <>
              <PageHeading
                title={t(found.titleKey)}
                subtitle={GAME_SCREENS[found.id] ? undefined : t(found.summaryKey)}
              />
              <GameStage game={found} />
            </>
          ) : (
            <PageHeading title={t('gamePlay.notFound.title')} subtitle={t('gamePlay.notFound.message')} />
          )
        }
      </AsyncContent>
      <div>
        <ButtonLink variant="secondary" to={ROUTES.visualGames}>
          {t('gamePlay.back')}
        </ButtonLink>
      </div>
    </div>
  )
}
