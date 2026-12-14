import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { ConfirmDialog } from './ConfirmDialog'

const baseProps = {
  open: true,
  title: 'Delete this draft?',
  message: 'Your answers will be removed from this browser.',
  confirmLabel: 'Delete draft',
  cancelLabel: 'Keep draft',
}

describe('ConfirmDialog', () => {
  it('renders role dialog with its title', () => {
    render(<ConfirmDialog {...baseProps} onConfirm={vi.fn()} onCancel={vi.fn()} />)

    expect(screen.getByRole('dialog', { name: 'Delete this draft?' })).toBeInTheDocument()
  })

  it('renders nothing when closed', () => {
    const { container } = render(
      <ConfirmDialog {...baseProps} open={false} onConfirm={vi.fn()} onCancel={vi.fn()} />,
    )

    expect(container).toBeEmptyDOMElement()
  })

  it('Escape calls onCancel', async () => {
    const user = userEvent.setup()
    const onCancel = vi.fn()
    render(<ConfirmDialog {...baseProps} onConfirm={vi.fn()} onCancel={onCancel} />)

    await user.keyboard('{Escape}')

    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('initial focus is on the cancel button', () => {
    render(<ConfirmDialog {...baseProps} onConfirm={vi.fn()} onCancel={vi.fn()} />)

    expect(screen.getByRole('button', { name: 'Keep draft' })).toHaveFocus()
  })

  it('Tab keeps focus inside the dialog', async () => {
    const user = userEvent.setup()
    render(<ConfirmDialog {...baseProps} onConfirm={vi.fn()} onCancel={vi.fn()} />)
    const cancel = screen.getByRole('button', { name: 'Keep draft' })
    const confirm = screen.getByRole('button', { name: 'Delete draft' })

    await user.tab()
    expect(confirm).toHaveFocus()

    await user.tab()
    expect(cancel).toHaveFocus()

    await user.tab({ shift: true })
    expect(confirm).toHaveFocus()
  })

  it('Tab brings focus back into the dialog from outside it', async () => {
    const user = userEvent.setup()
    render(
      <>
        <button type="button">Outside</button>
        <ConfirmDialog {...baseProps} onConfirm={vi.fn()} onCancel={vi.fn()} />
      </>,
    )

    await user.click(screen.getByRole('button', { name: 'Outside' }))
    await user.tab()

    expect(screen.getByRole('button', { name: 'Keep draft' })).toHaveFocus()
  })

  it('returns focus to the trigger after Escape', async () => {
    const user = userEvent.setup()
    function Harness() {
      const [open, setOpen] = useState(false)
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>
            Delete
          </button>
          <ConfirmDialog
            {...baseProps}
            open={open}
            onConfirm={() => setOpen(false)}
            onCancel={() => setOpen(false)}
          />
        </>
      )
    }
    render(<Harness />)
    const trigger = screen.getByRole('button', { name: 'Delete' })

    await user.click(trigger)
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('confirm calls onConfirm', async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    render(<ConfirmDialog {...baseProps} onConfirm={onConfirm} onCancel={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: 'Delete draft' }))

    expect(onConfirm).toHaveBeenCalledTimes(1)
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <ConfirmDialog {...baseProps} onConfirm={vi.fn()} onCancel={vi.fn()} />,
    )

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
