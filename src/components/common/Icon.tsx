import type { LucideIcon } from 'lucide-react'
import styles from './Icon.module.scss'

type IconSize = 'sm' | 'md' | 'lg' | 'xl' | 'hero'

interface IconProps {
  icon: LucideIcon
  size?: IconSize
}

// Icons are decorative: the text next to them always carries the meaning.
export function Icon({ icon: IconComponent, size = 'md' }: IconProps) {
  return <IconComponent className={`${styles.icon} ${styles[size]}`} aria-hidden="true" focusable="false" />
}
