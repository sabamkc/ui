import type { Option } from '../../types'
import { describedBy } from '../FormField/describedBy'
import '../../styles/controls.css'

export interface RadioGroupProps {
  name: string
  legend: string
  options: Option[]
  value: string | null
  onChange: (value: string) => void
  hint?: string
  error?: string
  required?: boolean
}

/**
 * Radio buttons where the user picks one option. The fieldset is named by its
 * legend, and the hint and error are linked to the fieldset.
 *
 * Each input has the id `${name}-${index}`, counting from 0. An error summary
 * links to `${name}-0` to focus the first option.
 */
export function RadioGroup({
  name,
  legend,
  options,
  value,
  onChange,
  hint,
  error,
  required = false,
}: RadioGroupProps) {
  return (
    <fieldset className="ui-group" aria-describedby={describedBy(name, hint, error)}>
      <legend>
        {legend}
        {required && <span> (required)</span>}
      </legend>
      {hint && (
        <p id={`${name}-hint`} className="ui-field-hint">
          {hint}
        </p>
      )}
      {options.map((option, index) => (
        <label key={option.value} className="ui-choice">
          <input
            id={`${name}-${index}`}
            type="radio"
            name={name}
            value={option.value}
            checked={option.value === value}
            onChange={() => onChange(option.value)}
            required={required}
          />
          {option.label}
        </label>
      ))}
      {error && (
        <p id={`${name}-error`} className="ui-field-error">
          {error}
        </p>
      )}
    </fieldset>
  )
}
