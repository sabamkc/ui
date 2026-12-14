import type { Meta, StoryObj } from '@storybook/react-vite'
import { MultiSelect } from './MultiSelect'

const toolOptions = [
  { value: 'email', label: 'Email' },
  { value: 'calendar', label: 'Calendar' },
  { value: 'chat', label: 'Chat' },
  { value: 'spreadsheets', label: 'Spreadsheets' },
  { value: 'documents', label: 'Documents' },
  { value: 'code', label: 'Code' },
]

const meta = {
  title: 'Forms/MultiSelect',
  component: MultiSelect,
} satisfies Meta<typeof MultiSelect>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    id: 'tools',
    label: 'Tools you use',
    options: toolOptions,
    value: [],
    onChange: () => undefined,
  },
}

export const WithSelection: Story = {
  args: {
    id: 'tools',
    label: 'Tools you use',
    options: toolOptions,
    value: ['email', 'chat'],
    onChange: () => undefined,
    hint: 'Choose every tool you use. Hold Control or Command to pick more than one.',
  },
}
