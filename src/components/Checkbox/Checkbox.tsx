import { describedBy } from '../FormField/describedBy'
import '../../styles/controls.css'

export interface CheckboxProps {
  id: string
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  error?: string
}

/**
 * A single checkbox with its label after it. It does not use FormField, because
 * FormField puts the label before the input, which is the wrong order here.
 */
export function Checkbox({ id, label, checked, onChange, error }: CheckboxProps) {
  return (
    <div>
      <div className="ui-choice">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, undefined, error)}
        />
        <label htmlFor={id}>{label}</label>
      </div>
      {error && (
        <p id={`${id}-error`} className="ui-field-error">
          {error}
        </p>
      )}
    </div>
  )
}
