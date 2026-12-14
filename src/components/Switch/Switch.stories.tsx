import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from './Switch'

const meta = {
  title: 'Forms/Switch',
  component: Switch,
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Off: Story = {
  args: {
    id: 'notify',
    label: 'Email notifications',
    checked: false,
    onChange: () => undefined,
  },
}

export const On: Story = {
  args: {
    id: 'notify',
    label: 'Email notifications',
    checked: true,
    onChange: () => undefined,
  },
}
