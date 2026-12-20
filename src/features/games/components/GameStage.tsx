import { Eye, EyeOff, Maximize, Minimize } from 'lucide-react'
import { Suspense } from 'react'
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

// The game screen: the only place where the reading bars appear and can be switched on or off.
// Games without gameplay yet show the shapes each eye will see.
export function GameStage({ game }: { game: Game }) {
  const { t } = useTranslation()
  const calibrated = useGlassesStore((state) => state.calibrated)
  const filterPair = useGlassesStore((state) => state.filterPair)
  const bars = useGlassesStore((state) => state.bars)
  const setBars = useGlassesStore((state) => state.setBars)
  const fullscreen = useFullscreen<HTMLDivElement>()
  const GameScreen = GAME_SCREENS[game.id]
  useAutoAdjust()

  return (
    <div className={styles.stage}>
      {game.instructionsKey && <p className={styles.instructions}>{t(game.instructionsKey)}</p>}
      <div ref={fullscreen.ref} className={styles.viewport} data-mode={fullscreen.mode}>
        <div className={styles.toolbar}>
          <Button
            variant={bars.enabled ? 'primary' : 'secondary'}
            aria-pressed={bars.enabled}
            onClick={() => setBars({ enabled: !bars.enabled })}
          >
            <Icon icon={bars.enabled ? Eye : EyeOff} size="sm" />
            {t('gamePlay.bars.toggle')}
            <span aria-hidden="true">{t(bars.enabled ? 'common.on' : 'common.off')}</span>
          </Button>
          {GameScreen && (
            <Button variant="secondary" aria-pressed={fullscreen.isActive} onClick={fullscreen.toggle}>
              <Icon icon={fullscreen.isActive ? Minimize : Maximize} size="sm" />
              {t('gamePlay.fullscreen')}
            </Button>
          )}
        </div>
        <StagePanel
          tone={GameScreen ? 'theme' : 'dark'}
          fill={Boolean(GameScreen)}
          bars={bars.enabled ? { pair: filterPair, width: bars.width, opacity: bars.opacity } : null}
        >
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
