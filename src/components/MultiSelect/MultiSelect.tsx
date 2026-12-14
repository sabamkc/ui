import type { Option } from '../../types'
import { describedBy } from '../FormField/describedBy'
import { FormField } from '../FormField/FormField'

export interface MultiSelectProps {
  id: string
  label: string
  options: Option[]
  value: string[]
  onChange: (value: string[]) => void
  hint?: string
  error?: string
  required?: boolean
}

/** Shows at most this many options before the list scrolls. */
const MAX_VISIBLE_OPTIONS = 5

/**
 * A list where the user can choose several options. It uses the native
 * multiple select, so keyboard and screen reader behaviour come from the browser.
 */
export function MultiSelect({
  id,
  label,
  options,
  value,
  onChange,
  hint,
  error,
  required = false,
}: MultiSelectProps) {
  return (
    <FormField inputId={id} label={label} hint={hint} error={error} required={required}>
      <select
        id={id}
        multiple
        size={Math.min(options.length, MAX_VISIBLE_OPTIONS)}
        value={value}
        onChange={(event) =>
          onChange(Array.from(event.target.selectedOptions, (option) => option.value))
        }
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FormField>
  )
}
