import { Maximize, Minimize } from 'lucide-react'
import { Suspense } from 'react'
import { ReadingBars } from '../../../components/accessibility/ReadingBars'
import { Alert } from '../../../components/common/Alert'
import { Button } from '../../../components/common/Button'
import { ButtonLink } from '../../../components/common/ButtonLink'
import { Icon } from '../../../components/common/Icon'
import { LoadingState } from '../../../components/common/LoadingState'
import { ROUTES } from '../../../app/routes/paths'
import { useFullscreen } from '../../../hooks/useFullscreen'
import { useTranslation } from '../../../hooks/useTranslation'
import { useGlassesStore } from '../../../store/glassesStore'
import { EyeShapes } from '../../glasses/components/EyeShapes'
import { StagePanel } from '../../glasses/components/StagePanel'
import { useAutoAdjust } from '../../glasses/hooks/useAutoAdjust'
import { GAME_SCREENS } from '../data/gameScreens'
import type { Game } from '../types/game'
import { ViewSettingsPanel } from './ViewSettingsPanel'
import styles from './GameStage.module.scss'

// Games without gameplay yet show the shapes each eye will see.
export function GameStage({ game }: { game: Game }) {
  const { t } = useTranslation()
  const calibrated = useGlassesStore((state) => state.calibrated)
  const fullscreen = useFullscreen<HTMLDivElement>()
  const GameScreen = GAME_SCREENS[game.id]
  useAutoAdjust()

  return (
    <div className={styles.stage}>
      {game.instructionsKey && <p className={styles.instructions}>{t(game.instructionsKey)}</p>}
      <div ref={fullscreen.ref} className={styles.viewport} data-mode={fullscreen.mode}>
        <div className={styles.screen}>
          <StagePanel tone={GameScreen ? 'theme' : 'dark'} fill={Boolean(GameScreen)}>
            {GameScreen ? (
              <Suspense
                fallback={
                  <div className={styles.loading}>
                    <LoadingState />
                  </div>
                }
              >
                <GameScreen />
              </Suspense>
            ) : (
              <EyeShapes />
            )}
          </StagePanel>
          {GameScreen && (
            <Button
              variant="secondary"
              className={styles.fullscreen}
              aria-label={t('gamePlay.fullscreen')}
              aria-pressed={fullscreen.isActive}
              title={t('gamePlay.fullscreen')}
              onClick={fullscreen.toggle}
            >
              <Icon icon={fullscreen.isActive ? Minimize : Maximize} size="sm" />
            </Button>
          )}
        </div>
        {/* The browser's full screen shows only this element, so the page-wide bars are repeated inside it. */}
        {fullscreen.mode === 'native' && <ReadingBars />}
      </div>
      {!calibrated && (
        <Alert tone="warning" title={t('gamePlay.notCalibrated.title')}>
          <p>{t('gamePlay.notCalibrated.message')}</p>
          <div className={styles.alertAction}>
            <ButtonLink variant="secondary" to={ROUTES.glassesCalibration}>
              {t('gamePlay.notCalibrated.action')}
            </ButtonLink>
          </div>
        </Alert>
      )}
      {!GameScreen && (
        <Alert tone="info" title={t('games.comingSoon.title')}>
          <p>{t('games.comingSoon.message', { title: t(game.titleKey) })}</p>
          <p>{t('gamePlay.preview.caption')}</p>
        </Alert>
      )}
      <ViewSettingsPanel />
    </div>
  )
}
