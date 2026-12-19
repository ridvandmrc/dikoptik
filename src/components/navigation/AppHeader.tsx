import { Accessibility, Gamepad2, Menu, X } from 'lucide-react'
import type { Ref } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../app/routes/paths'
import { useTranslation } from '../../hooks/useTranslation'
import { APP_NAME } from '../common/PageHeading'
import { Icon } from '../common/Icon'
import { UserMenu } from './UserMenu'
import styles from './AppHeader.module.scss'

interface AppHeaderProps {
  navId: string
  isNavOpen: boolean
  onToggleNav: () => void
  navToggleRef: Ref<HTMLButtonElement>
}

export function AppHeader({ navId, isNavOpen, onToggleNav, navToggleRef }: AppHeaderProps) {
  const { t } = useTranslation()

  return (
    <header className={styles.header}>
      <button
        ref={navToggleRef}
        type="button"
        className={styles.menuButton}
        aria-expanded={isNavOpen}
        aria-controls={navId}
        onClick={onToggleNav}
      >
        <Icon icon={isNavOpen ? X : Menu} />
        <span className={styles.menuLabel}>{t('nav.menu')}</span>
      </button>

      <Link to={ROUTES.dashboard} className={styles.brand}>
        <Icon icon={Gamepad2} size="lg" />
        {APP_NAME}
      </Link>

      <div className={styles.actions}>
        <Link to={ROUTES.accessibilitySettings} className={styles.shortcut}>
          <Icon icon={Accessibility} />
          <span className={styles.shortcutLabel}>{t('nav.accessibilityShortcut')}</span>
        </Link>
        <UserMenu />
      </div>
    </header>
  )
}
