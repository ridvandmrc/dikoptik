import styles from './GameHud.module.scss'

interface GameHudProps {
  // What to do next. Shown large.
  goal: string | null
  status: string
}

// Text only, so it also works without seeing color.
export function GameHud({ goal, status }: GameHudProps) {
  return (
    <div className={styles.hud}>
      {goal !== null && (
        // The key restarts the pop-in animation every time the goal changes.
        <p key={goal} className={styles.next}>
          {goal}
        </p>
      )}
      <p className={styles.chip}>{status}</p>
    </div>
  )
}
