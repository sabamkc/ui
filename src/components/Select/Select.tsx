import type { Option } from '../../types'
import { describedBy } from '../FormField/describedBy'
import { FormField } from '../FormField/FormField'

export interface SelectProps {
  id: string
  label: string
  options: Option[]
  value: string
  placeholder: string
  onChange: (value: string) => void
  hint?: string
  error?: string
  required?: boolean
}

/**
 * A single-choice dropdown. The placeholder is a disabled option with an empty
 * value, shown until the user chooses one of the options.
 */
export function Select({
  id,
  label,
  options,
  value,
  placeholder,
  onChange,
  hint,
  error,
  required = false,
}: SelectProps) {
  return (
    <FormField inputId={id} label={label} hint={hint} error={error} required={required}>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FormField>
  )
}
