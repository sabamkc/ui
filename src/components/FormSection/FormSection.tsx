import { useId } from 'react'
import type { ReactNode } from 'react'
import './FormSection.css'

export interface FormSectionProps {
  title: string
  children: ReactNode
}

/**
 * A group of related fields. The section is named by its heading, so screen
 * readers can list it as a region and jump to it.
 */
export function FormSection({ title, children }: FormSectionProps) {
  const headingId = useId()
  return (
    <section aria-labelledby={headingId} className="ui-form-section">
      <h2 id={headingId} className="ui-form-section__title">
        {title}
      </h2>
      {children}
    </section>
  )
}
