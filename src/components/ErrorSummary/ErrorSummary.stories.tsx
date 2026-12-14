import type { Meta, StoryObj } from '@storybook/react-vite'
import { ErrorSummary } from './ErrorSummary'

const meta = {
  title: 'Feedback/ErrorSummary',
  component: ErrorSummary,
} satisfies Meta<typeof ErrorSummary>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    errors: [
      { fieldId: 'email', message: 'Enter your email address.' },
      { fieldId: 'full-name', message: 'Enter your full name.' },
    ],
  },
}

export const SingleError: Story = {
  args: {
    errors: [{ fieldId: 'email', message: 'Enter your email address.' }],
    title: 'Fix 1 problem',
  },
}
