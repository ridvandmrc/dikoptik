import { Eye, EyeOff } from 'lucide-react'
import { Alert } from '../../../components/common/Alert'
import { Button } from '../../../components/common/Button'
import { ButtonLink } from '../../../components/common/ButtonLink'
import { Icon } from '../../../components/common/Icon'
import { ROUTES } from '../../../app/routes/paths'
import { useTranslation } from '../../../hooks/useTranslation'
import { useGlassesStore } from '../../../store/glassesStore'
import { EyeShapes } from '../../glasses/components/EyeShapes'
import { StagePanel } from '../../glasses/components/StagePanel'
import { useAutoAdjust } from '../../glasses/hooks/useAutoAdjust'
import type { Game } from '../types/game'
import { ViewSettingsPanel } from './ViewSettingsPanel'
import styles from './GameStage.module.scss'

// The game screen: the only place where the reading bars appear and can be switched on or off.
// Games are placeholders for now, so the stage shows the shapes each eye will see.
export function GameStage({ game }: { game: Game }) {
  const { t } = useTranslation()
  const calibrated = useGlassesStore((state) => state.calibrated)
  const filterPair = useGlassesStore((state) => state.filterPair)
  const bars = useGlassesStore((state) => state.bars)
  const setBars = useGlassesStore((state) => state.setBars)
  useAutoAdjust()

  return (
    <div className={styles.stage}>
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
      </div>
      <StagePanel bars={bars.enabled ? { pair: filterPair, width: bars.width, opacity: bars.opacity } : null}>
        <EyeShapes />
      </StagePanel>
      <Alert tone="info" title={t('games.comingSoon.title')}>
        <p>{t('games.comingSoon.message', { title: t(game.titleKey) })}</p>
        <p>{t('gamePlay.preview.caption')}</p>
      </Alert>
      <ViewSettingsPanel />
    </div>
  )
}
