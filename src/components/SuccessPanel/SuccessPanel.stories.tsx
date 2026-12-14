import type { Meta, StoryObj } from '@storybook/react-vite'
import { SuccessPanel } from './SuccessPanel'

const meta = {
  title: 'Feedback/SuccessPanel',
  component: SuccessPanel,
} satisfies Meta<typeof SuccessPanel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'Thanks, your details are in this browser',
    children: 'Nothing was sent anywhere. Your answers stay on this device for this session only.',
  },
}
