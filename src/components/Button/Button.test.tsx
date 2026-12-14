import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button'

describe('Button', () => {
  it('type defaults to button', () => {
    render(<Button>Save</Button>)

    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'button')
  })

  it('uses type submit when the caller asks for it', () => {
    render(<Button type="submit">Save</Button>)

    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'submit')
  })

  it('loading disables the button', () => {
    render(<Button loading>Save</Button>)

    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled()
  })

  it('loading sets aria-busy', () => {
    render(<Button loading>Save</Button>)

    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('aria-busy', 'true')
  })

  it('ignores clicks while loading', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    )

    await user.click(screen.getByRole('button', { name: 'Save' }))
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(onClick).not.toHaveBeenCalled()
  })

  it('defaults to the primary variant', () => {
    render(<Button>Save</Button>)

    expect(screen.getByRole('button')).toHaveClass('ui-button', 'ui-button--primary')
  })

  it('applies the secondary variant', () => {
    render(<Button variant="secondary">Back</Button>)

    expect(screen.getByRole('button')).toHaveClass('ui-button--secondary')
  })

  it('keeps a className passed by the caller', () => {
    render(<Button className="full-width">Save</Button>)

    expect(screen.getByRole('button')).toHaveClass('ui-button', 'full-width')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<Button variant="secondary">Back</Button>)

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
