import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { CheckboxGroup } from './CheckboxGroup'

const options = [
  { value: 'design', label: 'Design' },
  { value: 'code', label: 'Code' },
  { value: 'testing', label: 'Testing' },
]

describe('CheckboxGroup', () => {
  it('gives each option an id from the name and its position', () => {
    render(
      <CheckboxGroup
        name="interests"
        legend="Interests"
        options={options}
        value={[]}
        onChange={vi.fn()}
      />,
    )

    expect(screen.getByRole('checkbox', { name: 'Design' })).toHaveAttribute('id', 'interests-0')
    expect(screen.getByRole('checkbox', { name: 'Testing' })).toHaveAttribute('id', 'interests-2')
  })

  it('CheckboxGroup adds a value when checked', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <CheckboxGroup
        name="interests"
        legend="Interests"
        options={options}
        value={['design']}
        onChange={onChange}
      />,
    )

    await user.click(screen.getByRole('checkbox', { name: 'Code' }))

    expect(onChange).toHaveBeenCalledWith(['design', 'code'])
  })

  it('CheckboxGroup removes a value when unchecked', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <CheckboxGroup
        name="interests"
        legend="Interests"
        options={options}
        value={['design', 'code']}
        onChange={onChange}
      />,
    )

    await user.click(screen.getByRole('checkbox', { name: 'Design' }))

    expect(onChange).toHaveBeenCalledWith(['code'])
  })

  it('shows its required marker and error text', () => {
    render(
      <CheckboxGroup
        name="interests"
        legend="Interests"
        options={options}
        value={[]}
        onChange={vi.fn()}
        required
        error="Choose at least one interest."
      />,
    )

    expect(screen.getByRole('group', { name: /Interests\s*\(required\)/ })).toBeInTheDocument()
    expect(screen.getByText('Choose at least one interest.')).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <CheckboxGroup
        name="interests"
        legend="Interests"
        options={options}
        value={[]}
        onChange={vi.fn()}
        hint="Choose any that apply."
      />,
    )

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
