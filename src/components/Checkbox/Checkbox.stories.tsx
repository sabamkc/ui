import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from './Checkbox'

const meta = {
  title: 'Forms/Checkbox',
  component: Checkbox,
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    id: 'updates',
    label: 'Send me product updates',
    checked: false,
    onChange: () => undefined,
  },
}

export const Checked: Story = {
  args: {
    id: 'updates',
    label: 'Send me product updates',
    checked: true,
    onChange: () => undefined,
  },
}

export const WithError: Story = {
  args: {
    id: 'terms',
    label: 'I agree to the terms',
    checked: false,
    onChange: () => undefined,
    error: 'You must accept the terms to continue.',
  },
}
