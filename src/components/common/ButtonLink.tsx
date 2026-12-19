import type { ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { getButtonClassName, type ButtonVariant } from './buttonStyles'

interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant
  fullWidth?: boolean
  children: ReactNode
}

// Navigation that looks like a button. It stays a real link so screen readers announce it as one.
export function ButtonLink({ variant, fullWidth, className, children, ...rest }: ButtonLinkProps) {
  const classes = [getButtonClassName({ variant, fullWidth }), className].filter(Boolean).join(' ')
  return (
    <Link className={classes} {...rest}>
      {children}
    </Link>
  )
}
