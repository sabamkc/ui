import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert } from './Alert'

const meta = {
  title: 'Feedback/Alert',
  component: Alert,
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Info: Story = {
  args: {
    variant: 'info',
    title: 'Draft saved',
    children: 'You can come back and finish later.',
  },
}

export const Success: Story = {
  args: {
    variant: 'success',
    title: 'Details received',
    children: 'Thanks. We have your details.',
  },
}

export const Error: Story = {
  args: {
    variant: 'error',
    title: 'Something went wrong',
    children: 'Check your connection and try again.',
  },
}
