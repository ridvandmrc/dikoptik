import { useMemo, useState } from 'react'
import { Icon } from '../../../../components/common/Icon'
import { useTranslation } from '../../../../hooks/useTranslation'
import type { TranslationKey } from '../../../../i18n/translate'
import { playMistakeSound, playPopSound } from '../../../../services/audio'
import { useAnnouncerStore } from '../../../../store/announcerStore'
import { GameHud } from '../../components/GameHud'
import { GameResult } from '../../components/GameResult'
import { useEyeLevels } from '../../hooks/useEyeLevels'
import { HUNT_OBJECTS } from '../data/objects'
import { createHuntRound, HUNT_ROUNDS, type HuntCell, type HuntColor } from '../logic/hunt'
import styles from './ObjectHuntGame.module.scss'

const COLOR_KEYS: Readonly<Record<HuntColor, TranslationKey>> = {
  red: 'games.color.red',
  blue: 'games.color.blue',
  green: 'games.color.green',
  yellow: 'games.color.yellow',
  purple: 'games.color.purple',
  orange: 'games.color.orange',
  cyan: 'games.color.cyan',
}

const startGame = () => ({ seed: Date.now(), round: 0, mistakes: 0 })

export default function ObjectHuntGame() {
  const { t } = useTranslation()
  const announce = useAnnouncerStore((state) => state.announce)
  const eye = useEyeLevels()
  const [game, setGame] = useState(startGame)
  const finished = game.round >= HUNT_ROUNDS
  const round = useMemo(
    () =>
      createHuntRound({
        seed: game.seed,
        round: Math.min(game.round, HUNT_ROUNDS - 1),
        objectCount: HUNT_OBJECTS.length,
      }),
    [game.seed, game.round],
  )
  const describe = (cell: Pick<HuntCell, 'objectIndex' | 'color'>) =>
    t('objectHunt.item', { color: t(COLOR_KEYS[cell.color]), object: t(HUNT_OBJECTS[cell.objectIndex].nameKey) })
  const target = describe({ objectIndex: round.targetIndex, color: round.targetColor })

  const handlePick = (cell: HuntCell) => {
    if (finished) return
    if (cell.objectIndex !== round.targetIndex || cell.color !== round.targetColor) {
      playMistakeSound()
      announce(t('objectHunt.feedback.wrong', { picked: describe(cell), target }))
      setGame({ ...game, mistakes: game.mistakes + 1 })
      return
    }
    playPopSound()
    announce(t('objectHunt.feedback.correct'))
    setGame({ ...game, round: game.round + 1 })
  }

  return (
    <div className={styles.game}>
      <GameHud
        goal={finished ? null : t('objectHunt.hud.find', { target })}
        status={t('games.hud.mistakes', { count: game.mistakes })}
      />
      <p className={styles.progress}>
        {t('objectHunt.hud.progress', { found: game.round, total: HUNT_ROUNDS })}
      </p>
      <ul className={styles.grid}>
        {round.cells.map((cell, position) => (
          // Cells are fixed places on the board, so their position is their identity.
          <li key={position}>
            <button
              type="button"
              className={styles.cell}
              aria-label={describe(cell)}
              onClick={() => handlePick(cell)}
            >
              <span
                className={styles.object}
                data-color={cell.color}
                data-tilt={cell.tilt}
                {...(cell.color === 'red' ? eye.red : eye.other)}
              >
                <Icon icon={HUNT_OBJECTS[cell.objectIndex].icon} size="lg" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {finished && (
        <GameResult
          title={t('objectHunt.complete.title')}
          message={t('games.hud.mistakes', { count: game.mistakes })}
          actionLabel={t('games.playAgain')}
          onAction={() => setGame(startGame())}
        />
      )}
    </div>
  )
}
