import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextField } from './TextField'

const meta = {
  title: 'Forms/TextField',
  component: TextField,
} satisfies Meta<typeof TextField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    id: 'full-name',
    label: 'Full name',
    value: '',
    onChange: () => undefined,
    autoComplete: 'name',
  },
}

export const Phone: Story = {
  args: {
    id: 'phone',
    label: 'Phone',
    type: 'tel',
    value: '',
    onChange: () => undefined,
    autoComplete: 'tel',
    hint: 'Include the country code, for example +44 20 7946 0958.',
  },
}

export const WithError: Story = {
  args: {
    id: 'full-name',
    label: 'Full name',
    value: '',
    onChange: () => undefined,
    autoComplete: 'name',
    required: true,
    error: 'Enter your full name.',
  },
}
