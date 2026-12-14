import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { RadioGroup } from '../RadioGroup/RadioGroup'
import { ErrorSummary } from './ErrorSummary'

const errors = [
  { fieldId: 'email', message: 'Enter your email address.' },
  { fieldId: 'full-name', message: 'Enter your full name.' },
]

describe('ErrorSummary', () => {
  it('renders nothing with no errors', () => {
    const { container } = render(<ErrorSummary errors={[]} />)

    expect(container).toBeEmptyDOMElement()
  })

  it('links each error to its field', () => {
    render(<ErrorSummary errors={errors} />)

    expect(screen.getByRole('link', { name: 'Enter your email address.' })).toHaveAttribute(
      'href',
      '#email',
    )
    expect(screen.getByRole('link', { name: 'Enter your full name.' })).toHaveAttribute(
      'href',
      '#full-name',
    )
  })

  it('moves focus to the summary on mount', () => {
    render(<ErrorSummary errors={errors} />)

    expect(screen.getByRole('region', { name: 'There is a problem' })).toHaveFocus()
  })

  it('shows a custom title', () => {
    render(<ErrorSummary errors={errors} title="Fix 2 problems" />)

    expect(screen.getByRole('region', { name: 'Fix 2 problems' })).toBeInTheDocument()
  })

  it('clicking an error focuses the field and does not change the URL hash', async () => {
    const user = userEvent.setup()
    render(
      <>
        <ErrorSummary errors={errors} />
        <input id="email" aria-label="Email" />
      </>,
    )

    await user.click(screen.getByRole('link', { name: 'Enter your email address.' }))

    expect(screen.getByLabelText('Email')).toHaveFocus()
    expect(window.location.hash).toBe('')
  })

  it('links a group error to its first option', async () => {
    const user = userEvent.setup()
    render(
      <>
        <ErrorSummary errors={[{ fieldId: 'contact-0', message: 'Choose a contact method.' }]} />
        <RadioGroup
          name="contact"
          legend="Contact method"
          options={[
            { value: 'email', label: 'Email' },
            { value: 'phone', label: 'Phone' },
          ]}
          value={null}
          onChange={vi.fn()}
        />
      </>,
    )

    await user.click(screen.getByRole('link', { name: 'Choose a contact method.' }))

    expect(screen.getByRole('radio', { name: 'Email' })).toHaveFocus()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<ErrorSummary errors={errors} />)

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
