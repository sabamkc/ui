import '../../styles/controls.css'

export interface SwitchProps {
  id: string
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

/**
 * An on/off control. It is a native checkbox with role="switch", so the browser
 * handles the keyboard, and the label sits after the switch. CSS draws it as a
 * track with a knob.
 */
export function Switch({ id, label, checked, onChange }: SwitchProps) {
  return (
    <div className="ui-switch">
      <input
        id={id}
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <label htmlFor={id}>{label}</label>
    </div>
  )
}
