import { useId } from 'react'
import type { ReactNode } from 'react'
import './ReviewSummary.css'

export interface ReviewItem {
  label: string
  value: string
}

export interface ReviewSection {
  title: string
  changeHref: string
  items: ReviewItem[]
}

export interface ReviewSummaryProps {
  sections: ReviewSection[]
  renderLink?: (props: { href: string; children: ReactNode }) => ReactNode
}

function defaultRenderLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href}>{children}</a>
}

/**
 * The answers on the review step, one section at a time, each with a Change link back
 * to the step that holds it. The link's name includes the section title, so screen
 * reader users can tell the links apart.
 *
 * `renderLink` lets the app supply its router's link. By default the library renders a
 * plain anchor, so it does not depend on any router. The Change link is styled by its
 * wrapper, so an app link gets the same 44px size as the default one.
 */
export function ReviewSummary({ sections, renderLink = defaultRenderLink }: ReviewSummaryProps) {
  const baseId = useId()
  return (
    <div className="ui-review-summary">
      {sections.map((section, index) => {
        const headingId = `${baseId}-${index}`
        return (
          <section key={section.title} aria-labelledby={headingId} className="ui-review-section">
            <h2 id={headingId} className="ui-review-section__title">
              {section.title}
            </h2>
            <dl>
              {section.items.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
            <div className="ui-review-section__actions">
              {renderLink({
                href: section.changeHref,
                children: (
                  <>
                    Change <span className="ui-sr-only">{section.title}</span>
                  </>
                ),
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
