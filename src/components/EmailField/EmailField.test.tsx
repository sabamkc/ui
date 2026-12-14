import { render, screen } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { EmailField } from './EmailField'

describe('EmailField', () => {
  it('renders type email', () => {
    render(<EmailField id="email" label="Email" value="" onChange={vi.fn()} autoComplete="email" />)

    expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email')
  })

  it('passes the autocomplete value through', () => {
    render(<EmailField id="email" label="Email" value="" onChange={vi.fn()} autoComplete="email" />)

    expect(screen.getByLabelText('Email')).toHaveAttribute('autocomplete', 'email')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <EmailField id="email" label="Email" value="" onChange={vi.fn()} autoComplete="email" />,
    )

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
