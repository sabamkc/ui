import type { Meta, StoryObj } from '@storybook/react-vite'
import { ConfirmDialog } from './ConfirmDialog'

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
