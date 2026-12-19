import { CircleAlert, CircleCheck, Info, TriangleAlert, type LucideIcon } from 'lucide-react'
import type { HTMLAttributes, ReactNode } from 'react'
import { Icon } from './Icon'
import styles from './Alert.module.scss'

export type AlertTone = 'info' | 'success' | 'warning' | 'error'

const TONE_ICONS: Record<AlertTone, LucideIcon> = {
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  error: CircleAlert,
}

interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  tone?: AlertTone
  title?: string
  children?: ReactNode
}

// Tone is always paired with an icon and text, so meaning never depends on color alone.
export function Alert({ tone = 'info', title, children, className, ...rest }: AlertProps) {
  const classes = [styles.alert, styles[tone], className].filter(Boolean).join(' ')
  return (
    <div className={classes} {...rest}>
      <Icon icon={TONE_ICONS[tone]} />
      <div className={styles.body}>
        {title && <p className={styles.title}>{title}</p>}
        {children}
      </div>
    </div>
  )
}
