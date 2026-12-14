import { render, screen } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'
import { ReviewSummary } from './ReviewSummary'

const sections = [
  {
    title: 'Contact details',
    changeHref: '/about',
    items: [
      { label: 'Full name', value: 'Jane Doe' },
      { label: 'Email', value: 'jane@example.com' },
    ],
  },
]

describe('ReviewSummary', () => {
  it('renders review items as a term and a description', () => {
    render(<ReviewSummary sections={sections} />)

    expect(screen.getByText('Full name').tagName).toBe('DT')
    expect(screen.getByText('Jane Doe').tagName).toBe('DD')
  })

  it('each Change link names its section', () => {
    render(<ReviewSummary sections={sections} />)

    const link = screen.getByRole('link', { name: /Contact details/ })
    expect(link).toHaveAttribute('href', '/about')
    expect(link).toHaveTextContent('Change')
  })

  it('uses renderLink for Change links when provided', () => {
    render(
      <ReviewSummary
        sections={sections}
        renderLink={({ href, children }) => (
          <a href={href} data-router="app">
            {children}
          </a>
        )}
      />,
    )

    expect(screen.getByRole('link', { name: /Contact details/ })).toHaveAttribute(
      'data-router',
      'app',
    )
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<ReviewSummary sections={sections} />)

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
