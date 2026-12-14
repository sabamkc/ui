import { fireEvent, render, screen } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { DateField } from './DateField'

describe('DateField', () => {
  it('renders a native date input', () => {
    render(<DateField id="dob" label="Date of birth" value="" onChange={vi.fn()} />)

    expect(screen.getByLabelText('Date of birth')).toHaveAttribute('type', 'date')
  })

  it('sets autocomplete to bday', () => {
    render(<DateField id="dob" label="Date of birth" value="" onChange={vi.fn()} />)

    expect(screen.getByLabelText('Date of birth')).toHaveAttribute('autocomplete', 'bday')
  })

  it('passes max through', () => {
    render(
      <DateField id="dob" label="Date of birth" value="" onChange={vi.fn()} max="2026-12-14" />,
    )

    expect(screen.getByLabelText('Date of birth')).toHaveAttribute('max', '2026-12-14')
  })

  it('calls onChange with a YYYY-MM-DD string', () => {
    const onChange = vi.fn()
    render(<DateField id="dob" label="Date of birth" value="" onChange={onChange} />)

    fireEvent.change(screen.getByLabelText('Date of birth'), { target: { value: '2000-05-01' } })

    expect(onChange).toHaveBeenCalledWith('2000-05-01')
  })

  it('links the error through describedBy', () => {
    render(
      <DateField
        id="dob"
        label="Date of birth"
        value=""
        onChange={vi.fn()}
        error="Enter a date in the past."
      />,
    )

    expect(screen.getByLabelText('Date of birth')).toHaveAccessibleDescription(
      'Enter a date in the past.',
    )
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <DateField
        id="dob"
        label="Date of birth"
        value=""
        onChange={vi.fn()}
        max="2026-12-14"
        hint="You must be 18 or older."
      />,
    )

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
