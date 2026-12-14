import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { TextField } from './TextField'

describe('TextField', () => {
  it('sets the autocomplete attribute', () => {
    render(
      <TextField id="name" label="Full name" value="" onChange={vi.fn()} autoComplete="name" />,
    )

    expect(screen.getByRole('textbox')).toHaveAttribute('autocomplete', 'name')
  })

  it('uses type tel when type is tel', () => {
    render(
      <TextField
        id="phone"
        label="Phone"
        value=""
        onChange={vi.fn()}
        autoComplete="tel"
        type="tel"
      />,
    )

    expect(screen.getByLabelText('Phone')).toHaveAttribute('type', 'tel')
  })

  it('sets aria-invalid only when there is an error', () => {
    const { rerender } = render(
      <TextField id="name" label="Full name" value="" onChange={vi.fn()} autoComplete="name" />,
    )
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid')

    rerender(
      <TextField
        id="name"
        label="Full name"
        value=""
        onChange={vi.fn()}
        autoComplete="name"
        error="Enter your name."
      />,
    )
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('calls onChange with the typed text', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <TextField id="name" label="Full name" value="" onChange={onChange} autoComplete="name" />,
    )

    await user.type(screen.getByRole('textbox'), 'a')

    expect(onChange).toHaveBeenCalledWith('a')
  })

  it('keeps an empty value empty', async () => {
    const user = userEvent.setup()
    render(
      <TextField id="name" label="Full name" value="" onChange={vi.fn()} autoComplete="name" />,
    )

    await user.type(screen.getByRole('textbox'), 'a')

    expect(screen.getByRole('textbox')).toHaveValue('')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <TextField
        id="name"
        label="Full name"
        value=""
        onChange={vi.fn()}
        autoComplete="name"
        hint="As it appears on your ID."
      />,
    )

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
