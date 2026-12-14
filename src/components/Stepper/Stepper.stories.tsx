import type { Meta, StoryObj } from '@storybook/react-vite'
import { Stepper } from './Stepper'

const steps = ['Details', 'Preferences', 'Documents', 'Review']

const meta = {
  title: 'Navigation/Stepper',
  component: Stepper,
} satisfies Meta<typeof Stepper>

export default meta
type Story = StoryObj<typeof meta>

export const FirstStep: Story = {
  args: {
    steps,
    current: 0,
  },
}

export const MiddleStep: Story = {
  args: {
    steps,
    current: 2,
  },
}
