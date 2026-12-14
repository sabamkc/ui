import { describedBy } from '../FormField/describedBy'
import { FormField } from '../FormField/FormField'

export interface RangeSliderProps {
  id: string
  label: string
  min: number
  max: number
  step: number
  value: number
  format: (value: number) => string
  onChange: (value: number) => void
  hint?: string
  error?: string
  required?: boolean
}

/**
 * A slider for a number inside a range. The formatted value is shown beside the
 * slider and also set as aria-valuetext, so a screen reader says "$100", not "100".
 *
 * `required` only adds the marker to the label. A slider always has a value, and
 * the range input does not support the required attribute.
 */
export function RangeSlider({
  id,
  label,
  min,
  max,
  step,
  value,
  format,
  onChange,
  hint,
  error,
  required = false,
}: RangeSliderProps) {
  const text = format(value)
  return (
    <FormField inputId={id} label={label} hint={hint} error={error} required={required}>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-valuetext={text}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
      />
      <output htmlFor={id}>{text}</output>
    </FormField>
  )
}
