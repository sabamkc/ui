import type { Meta, StoryObj } from '@storybook/react-vite'
import { ReviewSummary } from './ReviewSummary'

const meta = {
  title: 'Forms/ReviewSummary',
  component: ReviewSummary,
} satisfies Meta<typeof ReviewSummary>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    sections: [
      {
        title: 'Contact details',
        changeHref: '/about',
        items: [
          { label: 'Full name', value: 'Jane Doe' },
          { label: 'Email', value: 'jane@example.com' },
        ],
      },
      {
        title: 'Preferences',
        changeHref: '/preferences',
        items: [
          { label: 'Preferred language', value: 'English' },
          { label: 'Email notifications', value: 'On' },
        ],
      },
    ],
  },
}
