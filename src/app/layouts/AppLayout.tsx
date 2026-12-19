import { useId } from 'react'
import { Outlet } from 'react-router-dom'
import { MAIN_CONTENT_ID, SkipLink } from '../../components/accessibility/SkipLink'
import { AppHeader } from '../../components/navigation/AppHeader'
import { MainNav } from '../../components/navigation/MainNav'
import { useDisclosure } from '../../hooks/useDisclosure'
import { useTranslation } from '../../hooks/useTranslation'
import styles from './AppLayout.module.scss'

export function AppLayout() {
  const navId = useId()
  const { t } = useTranslation()
  const { isOpen, toggle, close, containerRef, triggerRef } = useDisclosure<HTMLDivElement, HTMLButtonElement>()

  return (
    <div className={styles.app}>
      <SkipLink />
      <div ref={containerRef} className={styles.chrome}>
        <AppHeader navId={navId} isNavOpen={isOpen} onToggleNav={toggle} navToggleRef={triggerRef} />
        <MainNav id={navId} isOpen={isOpen} onNavigate={close} />
      </div>
      <main id={MAIN_CONTENT_ID} tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <p>{t('footer.tagline')}</p>
      </footer>
    </div>
  )
}
