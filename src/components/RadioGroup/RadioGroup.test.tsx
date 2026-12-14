import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { RadioGroup } from './RadioGroup'

const options = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' },
  { value: 'post', label: 'Post' },
]

describe('RadioGroup', () => {
  it('gives each option an id from the name and its position', () => {
    render(
      <RadioGroup
        name="contact"
        legend="Contact method"
        options={options}
        value={null}
        onChange={vi.fn()}
      />,
    )

    expect(screen.getByRole('radio', { name: 'Email' })).toHaveAttribute('id', 'contact-0')
    expect(screen.getByRole('radio', { name: 'Post' })).toHaveAttribute('id', 'contact-2')
  })

  it('RadioGroup accessible name is its legend', () => {
    render(
      <RadioGroup
        name="contact"
        legend="Contact method"
        options={options}
        value={null}
        onChange={vi.fn()}
      />,
    )

    expect(screen.getByRole('group', { name: 'Contact method' })).toBeInTheDocument()
  })

  it('RadioGroup checks the option that matches value', () => {
    render(
      <RadioGroup
        name="contact"
        legend="Contact method"
        options={options}
        value="phone"
        onChange={vi.fn()}
      />,
    )

    expect(screen.getByRole('radio', { name: 'Phone' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'Email' })).not.toBeChecked()
  })

  it('RadioGroup with null value checks nothing', () => {
    render(
      <RadioGroup
        name="contact"
        legend="Contact method"
        options={options}
        value={null}
        onChange={vi.fn()}
      />,
    )

    expect(screen.queryAllByRole('radio', { checked: true })).toHaveLength(0)
  })

  it('RadioGroup calls onChange with the chosen value', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <RadioGroup
        name="contact"
        legend="Contact method"
        options={options}
        value={null}
        onChange={onChange}
      />,
    )

    await user.click(screen.getByRole('radio', { name: 'Post' }))

    expect(onChange).toHaveBeenCalledWith('post')
  })

  it('links its hint and error to the group', () => {
    render(
      <RadioGroup
        name="contact"
        legend="Contact method"
        options={options}
        value={null}
        onChange={vi.fn()}
        hint="We reply within a day."
        error="Choose a contact method."
      />,
    )

    expect(screen.getByRole('group', { name: 'Contact method' })).toHaveAccessibleDescription(
      'We reply within a day. Choose a contact method.',
    )
  })

  it('adds a required marker to the legend', () => {
    render(
      <RadioGroup
        name="contact"
        legend="Contact method"
        options={options}
        value={null}
        onChange={vi.fn()}
        required
      />,
    )

    expect(screen.getByRole('group', { name: /Contact method\s*\(required\)/ })).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <RadioGroup
        name="contact"
        legend="Contact method"
        options={options}
        value={null}
        onChange={vi.fn()}
        hint="We reply within a day."
      />,
    )

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
