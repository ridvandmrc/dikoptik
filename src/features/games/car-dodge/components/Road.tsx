import { useSettingsStore } from '../../../../store/settingsStore'
import { useEyeLevels } from '../../hooks/useEyeLevels'
import { CAR_HEIGHT, CAR_WIDTH, LANE_COUNT, LANE_WIDTH, PLAYER_Y, ROAD_HEIGHT, type RaceState } from '../logic/race'
import { CarShape } from './CarShape'
import styles from './CarDodgeGame.module.scss'

const ROAD_WIDTH = LANE_WIDTH * LANE_COUNT
const VERGE = 40
const DASH_PERIOD = 60
const TREE_PERIOD = 125
const CENTER_X = CAR_WIDTH / 2
const CENTER_Y = CAR_HEIGHT / 2
const MAX_TILT = 14

const getCarX = (lane: number): number => lane * LANE_WIDTH + (LANE_WIDTH - CAR_WIDTH) / 2

export function Road({ race }: { race: RaceState }) {
  const eye = useEyeLevels()
  const reduceMotion = useSettingsStore((state) => state.reduceMotion)
  const scroll = reduceMotion ? 0 : race.distance
  const tilt = reduceMotion ? 0 : Math.max(-1, Math.min(1, race.lane - race.position)) * MAX_TILT
  const playerX = getCarX(race.position)

  return (
    <svg
      className={styles.road}
      viewBox={`${-VERGE} 0 ${ROAD_WIDTH + VERGE * 2} ${ROAD_HEIGHT}`}
      aria-hidden="true"
    >
      <rect className={styles.asphalt} width={ROAD_WIDTH} height={ROAD_HEIGHT} />
      {Array.from({ length: LANE_COUNT + 1 }, (_, edge) => {
        const isSide = edge === 0 || edge === LANE_COUNT
        return (
          <line
            key={edge}
            className={styles.marking}
            x1={edge * LANE_WIDTH}
            x2={edge * LANE_WIDTH}
            y1={-DASH_PERIOD}
            y2={ROAD_HEIGHT}
            strokeWidth={isSide ? 8 : 4}
            strokeDasharray={isSide ? undefined : '30 30'}
            transform={`translate(0 ${scroll % DASH_PERIOD})`}
          />
        )
      })}
      <g transform={`translate(0 ${scroll % TREE_PERIOD})`}>
        {Array.from({ length: ROAD_HEIGHT / TREE_PERIOD + 1 }, (_, index) => {
          const y = index * TREE_PERIOD - TREE_PERIOD / 2
          return (
            <g key={index} className={styles.tree}>
              <circle cx={-VERGE / 2} cy={y} r="15" />
              <circle cx={ROAD_WIDTH + VERGE / 2} cy={y + TREE_PERIOD / 2} r="15" />
            </g>
          )
        })}
      </g>
      {race.obstacles.map((obstacle) => (
        <g key={obstacle.id} transform={`translate(${getCarX(obstacle.lane)} ${obstacle.y})`}>
          {/* Traffic drives toward the player, so it is turned around. */}
          <g transform={`rotate(180 ${CENTER_X} ${CENTER_Y})`}>
            <g className={styles.car} data-color={obstacle.color} {...(obstacle.color === 'red' ? eye.red : eye.other)}>
              <CarShape />
            </g>
          </g>
        </g>
      ))}
      <g transform={`translate(${playerX} ${PLAYER_Y}) rotate(${tilt} ${CENTER_X} ${CENTER_Y})`}>
        <g className={styles.car} data-color={eye.otherColor} {...eye.other}>
          {race.phase === 'running' && !reduceMotion && (
            <path className={styles.flame} d={`M13 ${CAR_HEIGHT} L23 ${CAR_HEIGHT + 24} L33 ${CAR_HEIGHT} Z`} />
          )}
          <CarShape />
        </g>
      </g>
      {race.phase === 'crashed' && (
        <g transform={`translate(${playerX + CENTER_X} ${PLAYER_Y})`}>
          <path
            className={styles.burst}
            d="M0-46 L12-16 L44-28 L22 0 L48 22 L14 18 L8 48 L-8 20 L-42 32 L-22 4 L-46-22 L-14-16 Z"
          />
        </g>
      )}
    </svg>
  )
}
