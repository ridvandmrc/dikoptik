import { ChevronDown, LogOut, UserRound } from 'lucide-react'
import { useId } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ROUTES } from '../../app/routes/paths'
import { useDisclosure } from '../../hooks/useDisclosure'
import { useTranslation } from '../../hooks/useTranslation'
import { useAnnouncerStore } from '../../store/announcerStore'
import { useAuthStore } from '../../store/authStore'
import { Button } from '../common/Button'
import { Icon } from '../common/Icon'
import styles from './UserMenu.module.scss'

// A disclosure (button + panel) rather than an ARIA menu: every control inside is reachable with Tab.
export function UserMenu() {
  const user = useAuthStore((state) => state.currentUser)
  const logout = useAuthStore((state) => state.logout)
  const announce = useAnnouncerStore((state) => state.announce)
  const navigate = useNavigate()
  const { t } = useTranslation()
  const panelId = useId()
  const { isOpen, toggle, close, containerRef, triggerRef } = useDisclosure<HTMLDivElement, HTMLButtonElement>()

  if (!user) return null

  const handleLogout = () => {
    navigate(ROUTES.login, { replace: true })
    logout()
    announce(t('auth.loggedOut'))
  }

  return (
    <div ref={containerRef} className={styles.menu}>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={toggle}
      >
        <Icon icon={UserRound} />
        <span className={styles.name}>{user.fullName}</span>
        <span className={styles.srOnly}>{t('userMenu.label')}</span>
        <Icon icon={ChevronDown} size="sm" />
      </button>
      <div id={panelId} hidden={!isOpen} className={styles.panel}>
        <p className={styles.identity}>
          <strong>{user.fullName}</strong>
          <span>{user.email}</span>
        </p>
        <Link to={ROUTES.profile} className={styles.item} onClick={close}>
          <Icon icon={UserRound} size="sm" />
          {t('nav.profile')}
        </Link>
        <Button variant="secondary" fullWidth onClick={handleLogout}>
          <Icon icon={LogOut} size="sm" />
          {t('auth.logout')}
        </Button>
      </div>
    </div>
  )
}
