import type { Meta, StoryObj } from '@storybook/react-vite'
import { CheckboxGroup } from './CheckboxGroup'

const interestOptions = [
  { value: 'design', label: 'Design' },
  { value: 'code', label: 'Code' },
  { value: 'testing', label: 'Testing' },
  { value: 'writing', label: 'Writing' },
]

const meta = {
  title: 'Forms/CheckboxGroup',
  component: CheckboxGroup,
} satisfies Meta<typeof CheckboxGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    name: 'interests',
    legend: 'Interests',
    options: interestOptions,
    value: [],
    onChange: () => undefined,
  },
}

export const WithSelection: Story = {
  args: {
    name: 'interests',
    legend: 'Interests',
    options: interestOptions,
    value: ['design', 'testing'],
    onChange: () => undefined,
    hint: 'Choose any that apply. You can change this later.',
  },
}

export const WithError: Story = {
  args: {
    name: 'interests',
    legend: 'Interests',
    options: interestOptions,
    value: [],
    onChange: () => undefined,
    required: true,
    error: 'Choose at least one interest.',
  },
}
