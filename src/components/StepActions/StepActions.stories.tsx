import type { Meta, StoryObj } from '@storybook/react-vite'
import { StepActions } from './StepActions'

const meta = {
  title: 'Forms/StepActions',
  component: StepActions,
} satisfies Meta<typeof StepActions>

export default meta
type Story = StoryObj<typeof meta>

export const FirstStep: Story = {
  args: {
    showBack: false,
    onBack: () => undefined,
    onNext: () => undefined,
    nextLabel: 'Continue',
  },
}

export const LaterStep: Story = {
  args: {
    showBack: true,
    onBack: () => undefined,
    onNext: () => undefined,
    nextLabel: 'Continue',
  },
}
