import { useEffect, useId, useRef } from 'react'
import './ErrorSummary.css'

export interface ErrorSummaryProps {
  errors: { fieldId: string; message: string }[]
  title?: string
}

/**
 * Lists every error at the top of a form. It takes focus when errors appear, so a
 * screen reader reads it straight away. Each link focuses its field. The browser's
 * default click is cancelled, so the URL does not change.
 */
export function ErrorSummary({ errors, title = 'There is a problem' }: ErrorSummaryProps) {
  const titleId = useId()
  const summaryRef = useRef<HTMLElement>(null)
  const hasErrors = errors.length > 0

  // Focus the summary when errors first appear. Changes to the list while it is shown
  // do not move focus again.
  useEffect(() => {
    if (hasErrors) summaryRef.current?.focus()
  }, [hasErrors])

  if (!hasErrors) return null

  return (
    <section ref={summaryRef} tabIndex={-1} aria-labelledby={titleId} className="ui-error-summary">
      <h2 id={titleId} className="ui-error-summary__title">
        {title}
      </h2>
      <ul>
        {errors.map((error) => (
          <li key={error.fieldId}>
            <a
              href={`#${error.fieldId}`}
              onClick={(event) => {
                event.preventDefault()
                document.getElementById(error.fieldId)?.focus()
              }}
            >
              {error.message}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
