import type { ReactNode } from 'react'
import './Alert.css'

export interface AlertProps {
  variant: 'info' | 'success' | 'error'
  title?: string
  children: ReactNode
}

const VARIANT_NAMES: Record<AlertProps['variant'], string> = {
  info: 'Information',
  success: 'Success',
  error: 'Error',
}

/**
 * A message for the user. Errors use role="alert", so they are announced at once.
 * The other variants use role="status", so they are announced politely.
 * The variant name is in the text too, so colour is not the only signal.
 */
export function Alert({ variant, title, children }: AlertProps) {
  return (
    <div
      className={`ui-alert ui-alert--${variant}`}
      role={variant === 'error' ? 'alert' : 'status'}
    >
      <span className="ui-sr-only">{VARIANT_NAMES[variant]}:</span>
      {title && <p className="ui-alert__title">{title}</p>}
      {children}
    </div>
  )
}
