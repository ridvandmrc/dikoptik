import styles from './Button.module.scss'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'

interface ButtonStyleOptions {
  variant?: ButtonVariant
  fullWidth?: boolean
}

export function getButtonClassName({ variant = 'primary', fullWidth = false }: ButtonStyleOptions = {}): string {
  return [styles.button, styles[variant], fullWidth ? styles.fullWidth : ''].filter(Boolean).join(' ')
}
