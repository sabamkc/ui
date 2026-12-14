import { describedBy } from '../FormField/describedBy'
import { FormField } from '../FormField/FormField'

export interface DateFieldProps {
  id: string
  label: string
  /** The date as YYYY-MM-DD, or an empty string when no date is chosen. */
  value: string
  onChange: (value: string) => void
  /** The latest allowed date, as YYYY-MM-DD. */
  max?: string
  hint?: string
  error?: string
  required?: boolean
}

/**
 * A native date input. The browser shows its own calendar and date format, which is
 * more accessible than a custom calendar for version 1.
 */
export function DateField({
  id,
  label,
  value,
  onChange,
  max,
  hint,
  error,
  required = false,
}: DateFieldProps) {
  return (
    <FormField inputId={id} label={label} hint={hint} error={error} required={required}>
      <input
        id={id}
        type="date"
        value={value}
        max={max}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="bday"
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
      />
    </FormField>
  )
}
