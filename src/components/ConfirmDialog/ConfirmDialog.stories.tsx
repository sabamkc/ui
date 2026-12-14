import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Button } from '../Button/Button'
import { ConfirmDialog } from './ConfirmDialog'
import type { ConfirmDialogProps } from './ConfirmDialog'

const meta = {
  title: 'Feedback/ConfirmDialog',
  component: ConfirmDialog,
} satisfies Meta<typeof ConfirmDialog>

export default meta
type Story = StoryObj<typeof meta>

export const Open: Story = {
  args: {
    open: true,
    title: 'Delete this draft?',
    message: 'Your answers will be removed from this browser. This cannot be undone.',
    confirmLabel: 'Delete draft',
    cancelLabel: 'Keep draft',
    onConfirm: () => undefined,
    onCancel: () => undefined,
  },
}

type DialogText = Pick<ConfirmDialogProps, 'title' | 'message' | 'confirmLabel' | 'cancelLabel'>

/** Opens the dialog from a button, so focus can be checked on open and again on close. */
function DialogFromButton({ title, message, confirmLabel, cancelLabel }: DialogText) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Delete this draft</Button>
      <ConfirmDialog
        open={open}
        title={title}
        message={message}
        confirmLabel={confirmLabel}
        cancelLabel={cancelLabel}
        onConfirm={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      />
    </>
  )
}

export const OpenFromButton: Story = {
  args: {
    open: false,
    title: 'Delete this draft?',
    message: 'Your answers will be removed from this browser. This cannot be undone.',
    confirmLabel: 'Delete draft',
    cancelLabel: 'Keep draft',
    onConfirm: () => undefined,
    onCancel: () => undefined,
  },
  render: (args) => (
    <DialogFromButton
      title={args.title}
      message={args.message}
      confirmLabel={args.confirmLabel}
      cancelLabel={args.cancelLabel}
    />
  ),
}
