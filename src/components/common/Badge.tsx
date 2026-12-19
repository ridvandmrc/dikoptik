import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Icon } from './Icon'
import styles from './Badge.module.scss'

type BadgeTone = 'neutral' | 'success' | 'warning'

interface BadgeProps {
  tone?: BadgeTone
  icon?: LucideIcon
  children: ReactNode
}

export function Badge({ tone = 'neutral', icon, children }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[tone]}`}>
      {icon && <Icon icon={icon} size="sm" />}
      {children}
    </span>
  )
}
