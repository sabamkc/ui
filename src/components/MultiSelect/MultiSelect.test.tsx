import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { MultiSelect } from './MultiSelect'

const options = [
  { value: 'en', label: 'English' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
]

describe('MultiSelect', () => {
  it('MultiSelect has the multiple attribute', () => {
    render(<MultiSelect id="tools" label="Tools" options={options} value={[]} onChange={vi.fn()} />)

    expect(screen.getByRole('listbox')).toHaveAttribute('multiple')
  })

  it('shows up to five options at once', () => {
    const manyOptions = Array.from({ length: 7 }, (_, index) => ({
      value: `option-${index}`,
      label: `Option ${index}`,
    }))
    render(
      <MultiSelect id="tools" label="Tools" options={manyOptions} value={[]} onChange={vi.fn()} />,
    )

    expect(screen.getByRole('listbox')).toHaveAttribute('size', '5')
  })

  it('MultiSelect calls onChange with an array', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <MultiSelect id="tools" label="Tools" options={options} value={[]} onChange={onChange} />,
    )

    await user.selectOptions(screen.getByRole('listbox'), 'fr')

    expect(onChange).toHaveBeenCalledWith(['fr'])
  })

  it('sets aria-invalid only when there is an error', () => {
    const { rerender } = render(
      <MultiSelect id="tools" label="Tools" options={options} value={[]} onChange={vi.fn()} />,
    )
    expect(screen.getByRole('listbox')).not.toHaveAttribute('aria-invalid')

    rerender(
      <MultiSelect
        id="tools"
        label="Tools"
        options={options}
        value={[]}
        onChange={vi.fn()}
        error="Choose at least one tool."
      />,
    )
    expect(screen.getByRole('listbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <MultiSelect
        id="tools"
        label="Tools"
        options={options}
        value={[]}
        onChange={vi.fn()}
        hint="Choose every tool you use."
      />,
    )

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
