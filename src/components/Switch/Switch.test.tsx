import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { Switch } from './Switch'

describe('Switch', () => {
  it('Switch has role switch', () => {
    render(<Switch id="notify" label="Email notifications" checked={false} onChange={vi.fn()} />)

    expect(screen.getByRole('switch', { name: 'Email notifications' })).toBeInTheDocument()
  })

  it('Switch reflects checked state', () => {
    const { rerender } = render(
      <Switch id="notify" label="Email notifications" checked={false} onChange={vi.fn()} />,
    )
    expect(screen.getByRole('switch')).not.toBeChecked()

    rerender(<Switch id="notify" label="Email notifications" checked onChange={vi.fn()} />)
    expect(screen.getByRole('switch')).toBeChecked()
  })

  it('Space toggles the switch', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Switch id="notify" label="Email notifications" checked={false} onChange={onChange} />)

    await user.tab()
    await user.keyboard(' ')

    expect(onChange).toHaveBeenCalledWith(true)
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <Switch id="notify" label="Email notifications" checked={false} onChange={vi.fn()} />,
    )

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
