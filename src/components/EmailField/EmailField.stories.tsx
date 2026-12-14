import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmailField } from './EmailField'

const meta = {
  title: 'Forms/EmailField',
  component: EmailField,
} satisfies Meta<typeof EmailField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    id: 'email',
    label: 'Email',
    value: '',
    onChange: () => undefined,
    autoComplete: 'email',
  },
}

export const WithError: Story = {
  args: {
    id: 'email',
    label: 'Email',
    value: 'name@example',
    onChange: () => undefined,
    autoComplete: 'email',
    required: true,
    error: 'Enter an email address such as name@example.com.',
  },
}
