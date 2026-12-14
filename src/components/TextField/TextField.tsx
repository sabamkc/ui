import { describedBy } from '../FormField/describedBy'
import { FormField } from '../FormField/FormField'

export interface TextFieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  autoComplete: string
  type?: 'text' | 'tel' | 'email'
  hint?: string
  error?: string
  required?: boolean
  onBlur?: () => void
}

/** A single-line text input. The value is controlled, so the parent owns it. */
export function TextField({
  id,
  label,
  value,
  onChange,
  autoComplete,
  type = 'text',
  hint,
  error,
  required = false,
  onBlur,
}: TextFieldProps) {
  return (
    <FormField inputId={id} label={label} hint={hint} error={error} required={required}>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
      />
    </FormField>
  )
}
