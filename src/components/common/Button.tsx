import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { getButtonClassName, type ButtonVariant } from './buttonStyles'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  fullWidth?: boolean
  children: ReactNode
}

export function Button({ variant, fullWidth, className, type = 'button', children, ...rest }: ButtonProps) {
  const classes = [getButtonClassName({ variant, fullWidth }), className].filter(Boolean).join(' ')
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  )
}
