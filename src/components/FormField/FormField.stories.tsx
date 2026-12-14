import type { Meta, StoryObj } from '@storybook/react-vite'
import { describedBy } from './describedBy'
import { FormField } from './FormField'

const meta = {
  title: 'Forms/FormField',
  component: FormField,
} satisfies Meta<typeof FormField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    inputId: 'full-name',
    label: 'Full name',
    children: <input id="full-name" autoComplete="name" />,
  },
}

export const WithHint: Story = {
  args: {
    inputId: 'email',
    label: 'Email',
    hint: 'We only use this to contact you.',
    children: (
      <input
        id="email"
        type="email"
        autoComplete="email"
        aria-describedby={describedBy('email', 'We only use this to contact you.')}
      />
    ),
  },
}

export const WithError: Story = {
  args: {
    inputId: 'email',
    label: 'Email',
    error: 'Enter your email address.',
    required: true,
    children: (
      <input
        id="email"
        type="email"
        autoComplete="email"
        aria-invalid="true"
        aria-describedby={describedBy('email', undefined, 'Enter your email address.')}
      />
    ),
  },
}
