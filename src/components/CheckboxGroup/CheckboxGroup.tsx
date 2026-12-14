import type { Option } from '../../types'
import { describedBy } from '../FormField/describedBy'
import '../../styles/controls.css'

export interface CheckboxGroupProps {
  name: string
  legend: string
  options: Option[]
  value: string[]
  onChange: (value: string[]) => void
  hint?: string
  error?: string
  required?: boolean
}

/**
 * Checkboxes where the user picks any number of options. The fieldset is named
 * by its legend, and the hint and error are linked to the fieldset. Each input
 * has the id `${name}-${index}`, counting from 0, so an error summary can link to it.
 *
 * `required` only adds the marker to the legend. A native required checkbox
 * would force every box to be ticked, so the form checks the rule itself.
 */
export function CheckboxGroup({
  name,
  legend,
  options,
  value,
  onChange,
  hint,
  error,
  required = false,
}: CheckboxGroupProps) {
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
            type="checkbox"
            name={name}
            value={option.value}
            checked={value.includes(option.value)}
            onChange={(event) =>
              onChange(
                event.target.checked
                  ? [...value, option.value]
                  : value.filter((item) => item !== option.value),
              )
            }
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
