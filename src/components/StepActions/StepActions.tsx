import { Button } from '../Button/Button'
import './StepActions.css'

export interface StepActionsProps {
  showBack: boolean
  onBack: () => void
  onNext: () => void
  nextLabel: string
}

/**
 * The Back and Next buttons at the foot of a step. Back is hidden on the first step.
 * Next is always the last item, so it sits at the end of the row.
 */
export function StepActions({ showBack, onBack, onNext, nextLabel }: StepActionsProps) {
  return (
    <div className="ui-step-actions">
      {showBack && (
        <Button variant="secondary" onClick={onBack}>
          Back
        </Button>
      )}
      <Button variant="primary" onClick={onNext}>
        {nextLabel}
      </Button>
    </div>
  )
}
