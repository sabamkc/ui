import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { StepActions } from './StepActions'

describe('StepActions', () => {
  it('hides Back when showBack is false', () => {
    render(<StepActions showBack={false} onBack={vi.fn()} onNext={vi.fn()} nextLabel="Continue" />)

    expect(screen.queryByRole('button', { name: 'Back' })).not.toBeInTheDocument()
  })

  it('Next calls onNext', async () => {
    const user = userEvent.setup()
    const onNext = vi.fn()
    render(<StepActions showBack onBack={vi.fn()} onNext={onNext} nextLabel="Continue" />)

    await user.click(screen.getByRole('button', { name: 'Continue' }))

    expect(onNext).toHaveBeenCalledTimes(1)
  })

  it('Back calls onBack', async () => {
    const user = userEvent.setup()
    const onBack = vi.fn()
    render(<StepActions showBack onBack={onBack} onNext={vi.fn()} nextLabel="Continue" />)

    await user.click(screen.getByRole('button', { name: 'Back' }))

    expect(onBack).toHaveBeenCalledTimes(1)
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <StepActions showBack onBack={vi.fn()} onNext={vi.fn()} nextLabel="Continue" />,
    )

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
