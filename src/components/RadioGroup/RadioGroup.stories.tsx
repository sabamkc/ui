import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioGroup } from './RadioGroup'

const contactOptions = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' },
  { value: 'post', label: 'Post' },
]

const meta = {
  title: 'Forms/RadioGroup',
  component: RadioGroup,
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    name: 'contact',
    legend: 'Preferred contact method',
    options: contactOptions,
    value: null,
    onChange: () => undefined,
  },
}

export const WithSelection: Story = {
  args: {
    name: 'contact',
    legend: 'Preferred contact method',
    options: contactOptions,
    value: 'phone',
    onChange: () => undefined,
    hint: 'We only call during office hours.',
  },
}

export const WithError: Story = {
  args: {
    name: 'contact',
    legend: 'Preferred contact method',
    options: contactOptions,
    value: null,
    onChange: () => undefined,
    required: true,
    error: 'Choose a contact method.',
  },
}
