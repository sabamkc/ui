import type { Meta, StoryObj } from '@storybook/react-vite'
import { DateField } from './DateField'

const meta = {
  title: 'Forms/DateField',
  component: DateField,
} satisfies Meta<typeof DateField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    id: 'dob',
    label: 'Date of birth',
    value: '',
    onChange: () => undefined,
  },
}

export const WithMax: Story = {
  args: {
    id: 'dob',
    label: 'Date of birth',
    value: '',
    onChange: () => undefined,
    max: '2026-12-14',
    hint: 'You must be 18 or older.',
  },
}
