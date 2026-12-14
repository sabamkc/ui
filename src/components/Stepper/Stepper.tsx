import './Stepper.css'

export interface StepperProps {
  steps: string[]
  /** The 0-based index of the step the user is on. */
  current: number
}

/**
 * Shows where the user is in a multi-step flow. The current step has
 * aria-current="step". Finished steps say "(completed)" to screen readers, so
 * they are not told apart by colour alone.
 */
export function Stepper({ steps, current }: StepperProps) {
  return (
    <nav aria-label="Progress" className="ui-stepper">
      <ol>
        {steps.map((label, index) => (
          <li
            key={label}
            aria-current={index === current ? 'step' : undefined}
            className={`ui-stepper__item${index > current ? ' ui-stepper__item--upcoming' : ''}`}
          >
            {label}
            {index < current && <span className="ui-sr-only"> (completed)</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
