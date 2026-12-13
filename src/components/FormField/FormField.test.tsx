import { render, screen } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'
import { describedBy } from './describedBy'
import { FormField } from './FormField'

describe('FormField', () => {
  it('links the label to the child input', () => {
    render(
      <FormField inputId="full-name" label="Full name">
        <input id="full-name" />
      </FormField>,
    )

    expect(screen.getByLabelText('Full name')).toBe(screen.getByRole('textbox'))
  })

  it('shows the hint and includes its id in describedBy', () => {
    const hint = 'We only use this to contact you.'
    render(
      <FormField inputId="email" label="Email" hint={hint}>
        <input id="email" aria-describedby={describedBy('email', hint)} />
      </FormField>,
    )

    expect(screen.getByRole('textbox')).toHaveAccessibleDescription(hint)
  })

  it('shows the error and includes its id in describedBy', () => {
    const error = 'Enter your email address.'
    render(
      <FormField inputId="email" label="Email" error={error}>
        <input id="email" aria-describedby={describedBy('email', undefined, error)} />
      </FormField>,
    )

    expect(screen.getByRole('textbox')).toHaveAccessibleDescription(error)
  })

  it('renders a 300-character error in full', () => {
    const error = 'a'.repeat(300)
    render(
      <FormField inputId="notes" label="Notes" error={error}>
        <input id="notes" />
      </FormField>,
    )

    expect(screen.getByText(error).textContent).toHaveLength(300)
  })

  it('shows a visible required marker', () => {
    render(
      <FormField inputId="name" label="Full name" required>
        <input id="name" />
      </FormField>,
    )

    expect(screen.getByText('(required)')).toBeInTheDocument()
  })

  it('describedBy returns undefined with no hint or error', () => {
    expect(describedBy('name')).toBeUndefined()
  })

  it('describedBy lists both ids when there is a hint and an error', () => {
    expect(describedBy('name', 'Hint', 'Error')).toBe('name-hint name-error')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <FormField
        inputId="email"
        label="Email"
        hint="We only use this to contact you."
        error="Enter your email address."
      >
        <input
          id="email"
          aria-describedby={describedBy(
            'email',
            'We only use this to contact you.',
            'Enter your email address.',
          )}
        />
      </FormField>,
    )

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
