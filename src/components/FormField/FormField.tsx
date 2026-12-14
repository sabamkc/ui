import type { ReactNode } from 'react'
import '../../styles/controls.css'

export interface FormFieldProps {
  inputId: string
  label: string
  hint?: string
  error?: string
  required?: boolean
  children: ReactNode
}

/**
 * Wraps one input with its label, hint and error. The child input links to the
 * hint and error with describedBy(inputId, hint, error).
 */
export function FormField({
  inputId,
  label,
  hint,
  error,
  required = false,
  children,
}: FormFieldProps) {
  return (
    <div className="ui-form-field">
      <label htmlFor={inputId}>
        {label}
        {required && <span> (required)</span>}
      </label>
      {children}
      {hint && (
        <p id={`${inputId}-hint`} className="ui-field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${inputId}-error`} className="ui-field-error">
          {error}
        </p>
      )}
    </div>
  )
}
