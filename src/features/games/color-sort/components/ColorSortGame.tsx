import { useRef, useState } from 'react'
import { Button } from '../../../../components/common/Button'
import { useTranslation } from '../../../../hooks/useTranslation'
import { playMistakeSound, playPopSound } from '../../../../services/audio'
import { useAnnouncerStore } from '../../../../store/announcerStore'
import { GameHud } from '../../components/GameHud'
import { GameResult } from '../../components/GameResult'
import { useBoardDrag } from '../../hooks/useBoardDrag'
import { createSort, FRUIT_COLORS, getBasketAt, LEVEL_COUNT, sortFruit, type Fruit, type FruitColor } from '../logic/sort'
import { COLOR_KEYS, FRUIT_KEYS } from '../utils/labels'
import { SortBoard } from './SortBoard'
import styles from './ColorSortGame.module.scss'

export default function ColorSortGame() {
  const { t } = useTranslation()
  const announce = useAnnouncerStore((state) => state.announce)
  const boardRef = useRef<SVGSVGElement>(null)
  const [sort, setSort] = useState(() => createSort(Date.now(), 0))
  const next = sort.pile.at(-1)
  const isLastLevel = sort.level === LEVEL_COUNT - 1

  const place = (fruit: Fruit, basket: FruitColor) => {
    const result = sortFruit(sort, fruit.id, basket)
    setSort(result)
    if (result.pile.length === sort.pile.length) {
      playMistakeSound()
      announce(t('colorSort.feedback.wrong', { fruit: t(FRUIT_KEYS[fruit.color]) }))
      return
    }
    playPopSound()
    const upcoming = result.pile.at(-1)
    announce(
      upcoming ? t('colorSort.feedback.correct', { fruit: t(FRUIT_KEYS[upcoming.color]) }) : t('colorSort.complete'),
    )
  }

  const drag = useBoardDrag<Fruit>(boardRef, (fruit, point) => {
    const basket = getBasketAt(point)
    if (basket) place(fruit, basket)
  })

  return (
    <div className={styles.game}>
      <GameHud
        goal={t('colorSort.hud.left', { count: sort.pile.length })}
        status={t('games.hud.mistakes', { count: sort.mistakes })}
      />
      <p className={styles.info}>
        {t('games.hud.level', { level: sort.level + 1, total: LEVEL_COUNT })}
        {next && ` · ${t('colorSort.current', { fruit: t(FRUIT_KEYS[next.color]) })}`}
      </p>
      <div className={styles.boardHost}>
        <SortBoard boardRef={boardRef} sort={sort} drag={drag} />
      </div>
      <div className={styles.baskets}>
        {FRUIT_COLORS.map((color) => (
          <Button
            key={color}
            variant="secondary"
            aria-label={t('colorSort.basket', { color: t(COLOR_KEYS[color]) })}
            aria-disabled={!next}
            onClick={() => next && place(next, color)}
          >
            {t(COLOR_KEYS[color])}
          </Button>
        ))}
      </div>
      {!next && (
        <GameResult
          delayed
          title={t('colorSort.complete')}
          message={t('games.hud.mistakes', { count: sort.mistakes })}
          actionLabel={t(isLastLevel ? 'games.playAgain' : 'games.nextLevel')}
          onAction={() => setSort(createSort(Date.now(), isLastLevel ? 0 : sort.level + 1))}
        />
      )}
    </div>
  )
}
