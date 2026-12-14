import type { ButtonHTMLAttributes, MouseEvent } from 'react'
import './Button.css'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
  loading?: boolean
}

/**
 * A button. `type` defaults to "button", so it never submits a form by accident.
 *
 * While `loading`, the button is marked aria-disabled and aria-busy, and clicks are
 * cancelled. It is not disabled, because a disabled button drops keyboard focus and
 * the user would lose their place while the action runs.
 */
export function Button({
  variant = 'primary',
  loading = false,
  type = 'button',
  disabled = false,
  className,
  onClick,
  children,
  ...rest
}: ButtonProps) {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (loading) {
      // Cancel the click, including any form submit it would cause.
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  return (
    <button
      {...rest}
      type={type}
      className={`ui-button ui-button--${variant}${className ? ` ${className}` : ''}`}
      disabled={disabled}
      aria-disabled={loading ? true : undefined}
      aria-busy={loading ? true : undefined}
      onClick={handleClick}
    >
      {children}
    </button>
  )
}
