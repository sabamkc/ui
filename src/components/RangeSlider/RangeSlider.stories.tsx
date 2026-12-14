import type { Meta, StoryObj } from '@storybook/react-vite'
import { RangeSlider } from './RangeSlider'

const formatUsd = (value: number) => `$${value.toLocaleString('en-US')}`

const meta = {
  title: 'Forms/RangeSlider',
  component: RangeSlider,
} satisfies Meta<typeof RangeSlider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    id: 'budget',
    label: 'Monthly budget',
    min: 0,
    max: 1000,
    step: 10,
    value: 100,
    format: formatUsd,
    onChange: () => undefined,
  },
}

export const AtMaximum: Story = {
  args: {
    id: 'budget',
    label: 'Monthly budget',
    min: 0,
    max: 1000,
    step: 10,
    value: 1000,
    format: formatUsd,
    onChange: () => undefined,
    hint: 'Between $0 and $1,000, in steps of $10.',
  },
}

export const WithError: Story = {
  args: {
    id: 'budget',
    label: 'Monthly budget',
    min: 0,
    max: 1000,
    step: 10,
    value: 0,
    format: formatUsd,
    onChange: () => undefined,
    required: true,
    error: 'Choose an amount above $0.',
  },
}
