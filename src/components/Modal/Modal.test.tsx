import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Modal } from './Modal'

describe('Modal', () => {
  it('focuses the dialog itself when nothing inside it can take focus', () => {
    render(
      <Modal open title="Notice" onClose={vi.fn()}>
        <p>Read this before you continue.</p>
      </Modal>,
    )

    expect(screen.getByRole('dialog', { name: 'Notice' })).toHaveFocus()
  })

  it('Tab stays on the dialog when nothing inside it can take focus', async () => {
    const user = userEvent.setup()
    render(
      <Modal open title="Notice" onClose={vi.fn()}>
        <p>Read this before you continue.</p>
      </Modal>,
    )

    await user.tab()

    expect(screen.getByRole('dialog', { name: 'Notice' })).toHaveFocus()
  })
})
