import type { ButtonHTMLAttributes } from 'react'
import './Button.css'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
  loading?: boolean
}

/**
 * A button. `type` defaults to "button", so it never submits a form by accident.
 * While `loading`, it is disabled and marked aria-busy, so a second click cannot fire.
 */
export function Button({
  variant = 'primary',
  loading = false,
  type = 'button',
  disabled = false,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      className={`ui-button ui-button--${variant}${className ? ` ${className}` : ''}`}
      disabled={disabled || loading}
      aria-busy={loading ? true : undefined}
    >
      {children}
    </button>
  )
}
