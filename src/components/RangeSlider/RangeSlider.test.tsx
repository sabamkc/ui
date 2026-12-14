import { fireEvent, render, screen } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { RangeSlider } from './RangeSlider'

const formatUsd = (value: number) => `$${value.toLocaleString('en-US')}`

describe('RangeSlider', () => {
  it('RangeSlider sets min, max and step', () => {
    render(
      <RangeSlider
        id="budget"
        label="Monthly budget"
        min={0}
        max={1000}
        step={10}
        value={100}
        format={formatUsd}
        onChange={vi.fn()}
      />,
    )

    const slider = screen.getByRole('slider', { name: 'Monthly budget' })
    expect(slider).toHaveAttribute('min', '0')
    expect(slider).toHaveAttribute('max', '1000')
    expect(slider).toHaveAttribute('step', '10')
  })

  it('RangeSlider shows the formatted value', () => {
    render(
      <RangeSlider
        id="budget"
        label="Monthly budget"
        min={0}
        max={1000}
        step={10}
        value={100}
        format={formatUsd}
        onChange={vi.fn()}
      />,
    )

    expect(screen.getByText('$100')).toBeInTheDocument()
  })

  it('RangeSlider sets aria-valuetext', () => {
    render(
      <RangeSlider
        id="budget"
        label="Monthly budget"
        min={0}
        max={1000}
        step={10}
        value={100}
        format={formatUsd}
        onChange={vi.fn()}
      />,
    )

    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuetext', '$100')
  })

  it('shows the formatted value at both ends', () => {
    const props = {
      id: 'budget',
      label: 'Monthly budget',
      min: 0,
      max: 1000,
      step: 10,
      format: formatUsd,
      onChange: vi.fn(),
    }
    const { rerender } = render(<RangeSlider {...props} value={0} />)
    expect(screen.getByText('$0')).toBeInTheDocument()

    rerender(<RangeSlider {...props} value={1000} />)
    expect(screen.getByText('$1,000')).toBeInTheDocument()
  })

  it('RangeSlider calls onChange with a number', () => {
    const onChange = vi.fn()
    render(
      <RangeSlider
        id="budget"
        label="Monthly budget"
        min={0}
        max={1000}
        step={10}
        value={100}
        format={formatUsd}
        onChange={onChange}
      />,
    )

    fireEvent.change(screen.getByRole('slider'), { target: { value: '150' } })

    expect(onChange).toHaveBeenCalledWith(150)
  })

  it('sets aria-invalid only when there is an error', () => {
    const props = {
      id: 'budget',
      label: 'Monthly budget',
      min: 0,
      max: 1000,
      step: 10,
      value: 0,
      format: formatUsd,
      onChange: vi.fn(),
    }
    const { rerender } = render(<RangeSlider {...props} />)
    expect(screen.getByRole('slider')).not.toHaveAttribute('aria-invalid')

    rerender(<RangeSlider {...props} error="Choose an amount above $0." />)
    expect(screen.getByRole('slider')).toHaveAttribute('aria-invalid', 'true')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <RangeSlider
        id="budget"
        label="Monthly budget"
        min={0}
        max={1000}
        step={10}
        value={100}
        format={formatUsd}
        onChange={vi.fn()}
        hint="Between $0 and $1,000."
      />,
    )

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
