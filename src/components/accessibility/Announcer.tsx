import { useAnnouncerStore } from '../../store/announcerStore'
import styles from './Announcer.module.scss'

// One polite live region for the whole app. Use it for outcomes that have no focused element,
// such as "Profile saved". Do not announce what a native control already announces.
export function Announcer() {
  const id = useAnnouncerStore((state) => state.id)
  const message = useAnnouncerStore((state) => state.message)

  return (
    <output aria-live="polite" className={styles.region}>
      {message && <p key={id}>{message}</p>}
    </output>
  )
}
