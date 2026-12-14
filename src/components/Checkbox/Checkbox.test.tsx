import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { Checkbox } from './Checkbox'

describe('Checkbox', () => {
  it('Checkbox calls onChange with a boolean', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <Checkbox id="updates" label="Send me product updates" checked={false} onChange={onChange} />,
    )

    await user.click(screen.getByRole('checkbox', { name: 'Send me product updates' }))

    expect(onChange).toHaveBeenCalledWith(true)
  })

  it('Checkbox links its error', () => {
    render(
      <Checkbox
        id="terms"
        label="I agree to the terms"
        checked={false}
        onChange={vi.fn()}
        error="You must accept the terms."
      />,
    )

    const checkbox = screen.getByRole('checkbox', { name: 'I agree to the terms' })
    expect(checkbox).toHaveAccessibleDescription('You must accept the terms.')
    expect(checkbox).toHaveAttribute('aria-invalid', 'true')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <Checkbox id="updates" label="Send me product updates" checked={false} onChange={vi.fn()} />,
    )

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
