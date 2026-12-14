import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'

const meta = {
  title: 'Actions/Button',
  component: Button,
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    children: 'Continue',
    variant: 'primary',
  },
}

export const Secondary: Story = {
  args: {
    children: 'Back',
    variant: 'secondary',
  },
}

export const Loading: Story = {
  args: {
    children: 'Saving…',
    variant: 'primary',
    loading: true,
  },
}
