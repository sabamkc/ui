import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from './Select'

const languageOptions = [
  { value: 'en', label: 'English' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'es', label: 'Spanish' },
]

const meta = {
  title: 'Forms/Select',
  component: Select,
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    id: 'language',
    label: 'Preferred language',
    options: languageOptions,
    value: '',
    placeholder: 'Choose a language',
    onChange: () => undefined,
  },
}

export const WithError: Story = {
  args: {
    id: 'language',
    label: 'Preferred language',
    options: languageOptions,
    value: '',
    placeholder: 'Choose a language',
    onChange: () => undefined,
    required: true,
    error: 'Choose a language.',
  },
}
