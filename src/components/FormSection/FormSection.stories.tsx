import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormSection } from './FormSection'

const meta = {
  title: 'Forms/FormSection',
  component: FormSection,
} satisfies Meta<typeof FormSection>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'Contact details',
    children: 'Fields for this section go here.',
  },
}
