import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { Select } from './Select'

const options = [
  { value: 'en', label: 'English' },
  { value: 'fr', label: 'French' },
]

describe('Select', () => {
  it('shows the placeholder selected when value is empty', () => {
    render(
      <Select
        id="language"
        label="Language"
        options={options}
        value=""
        placeholder="Choose a language"
        onChange={vi.fn()}
      />,
    )

    expect(screen.getByRole('combobox')).toHaveDisplayValue('Choose a language')
  })

  it('placeholder option is disabled', () => {
    render(
      <Select
        id="language"
        label="Language"
        options={options}
        value=""
        placeholder="Choose a language"
        onChange={vi.fn()}
      />,
    )

    expect(screen.getByRole('option', { name: 'Choose a language' })).toBeDisabled()
  })

  it('calls onChange with the chosen value', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <Select
        id="language"
        label="Language"
        options={options}
        value=""
        placeholder="Choose a language"
        onChange={onChange}
      />,
    )

    await user.selectOptions(screen.getByRole('combobox'), 'fr')

    expect(onChange).toHaveBeenCalledWith('fr')
  })

  it('sets aria-invalid only when there is an error', () => {
    const { rerender } = render(
      <Select
        id="language"
        label="Language"
        options={options}
        value=""
        placeholder="Choose a language"
        onChange={vi.fn()}
      />,
    )
    expect(screen.getByRole('combobox')).not.toHaveAttribute('aria-invalid')

    rerender(
      <Select
        id="language"
        label="Language"
        options={options}
        value=""
        placeholder="Choose a language"
        onChange={vi.fn()}
        error="Choose a language."
      />,
    )
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <Select
        id="language"
        label="Language"
        options={options}
        value=""
        placeholder="Choose a language"
        onChange={vi.fn()}
        hint="Used for the confirmation emails."
      />,
    )

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
