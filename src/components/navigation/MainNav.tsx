import { NavLink } from 'react-router-dom'
import { useTranslation } from '../../hooks/useTranslation'
import { Icon } from '../common/Icon'
import { NAV_ITEMS } from './navItems'
import styles from './MainNav.module.scss'

interface MainNavProps {
  id: string
  isOpen: boolean
  onNavigate: () => void
}

// NavLink sets aria-current="page" on the active link, which screen readers announce
// and the styles below also show with a marker, so the current page is not conveyed by color alone.
export function MainNav({ id, isOpen, onNavigate }: MainNavProps) {
  const { t } = useTranslation()

  return (
    <nav id={id} aria-label={t('nav.main')} className={`${styles.nav} ${isOpen ? styles.open : ''}`}>
      <ul className={styles.list}>
        {NAV_ITEMS.map((item) => (
          <li key={item.path}>
            <NavLink to={item.path} onClick={onNavigate} className={styles.link}>
              <Icon icon={item.icon} />
              {t(item.labelKey)}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
