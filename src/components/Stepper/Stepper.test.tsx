import { render, screen } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'
import { Stepper } from './Stepper'

const steps = ['About you', 'Preferences', 'Documents', 'Review']

describe('Stepper', () => {
  it('marks only the current step with aria-current', () => {
    render(<Stepper steps={steps} current={1} />)

    expect(screen.getByRole('listitem', { current: 'step' })).toHaveTextContent('Preferences')
  })

  it('marks completed steps for screen readers', () => {
    render(<Stepper steps={steps} current={2} />)

    // A listitem takes no name from its content, so find the item by its text.
    expect(screen.getByText(/About you/)).toHaveTextContent('(completed)')
    expect(screen.getByText(/Review/)).not.toHaveTextContent('completed')
  })

  it('is labelled as progress navigation', () => {
    render(<Stepper steps={steps} current={0} />)

    expect(screen.getByRole('navigation', { name: 'Progress' })).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<Stepper steps={steps} current={1} />)

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
