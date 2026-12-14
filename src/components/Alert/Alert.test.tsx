import { render, screen } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'
import { Alert } from './Alert'

describe('Alert', () => {
  it('error alert has role alert', () => {
    render(<Alert variant="error">Something went wrong.</Alert>)

    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong.')
  })

  it('info alert has role status', () => {
    render(<Alert variant="info">Your draft is saved.</Alert>)

    expect(screen.getByRole('status')).toHaveTextContent('Your draft is saved.')
  })

  it('success alert has role status', () => {
    render(<Alert variant="success">Thanks, we have your details.</Alert>)

    expect(screen.getByRole('status')).toHaveTextContent('Thanks, we have your details.')
  })

  it('shows the title', () => {
    render(
      <Alert variant="error" title="Payment failed">
        Try again in a few minutes.
      </Alert>,
    )

    expect(screen.getByText('Payment failed')).toBeInTheDocument()
  })

  it('names the variant in the text for screen readers', () => {
    render(<Alert variant="success">Saved.</Alert>)

    expect(screen.getByText('Success:')).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <Alert variant="info" title="Draft saved">
        You can come back later.
      </Alert>,
    )

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
