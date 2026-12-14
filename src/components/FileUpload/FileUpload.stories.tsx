import type { Meta, StoryObj } from '@storybook/react-vite'
import { FileUpload } from './FileUpload'

const sampleFile = new File([new Uint8Array(384 * 1024)], 'passport-scan.pdf', {
  type: 'application/pdf',
})

const meta = {
  title: 'Forms/FileUpload',
  component: FileUpload,
} satisfies Meta<typeof FileUpload>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {
  args: {
    id: 'document',
    label: 'Document',
    accept: '.pdf,.jpg,.png',
    file: null,
    onChange: () => undefined,
    hint: 'PDF, JPG or PNG, up to 5 MB.',
  },
}

export const WithFile: Story = {
  args: {
    id: 'document',
    label: 'Document',
    accept: '.pdf,.jpg,.png',
    file: sampleFile,
    onChange: () => undefined,
    hint: 'PDF, JPG or PNG, up to 5 MB.',
  },
}

export const WithError: Story = {
  args: {
    id: 'document',
    label: 'Document',
    accept: '.pdf,.jpg,.png',
    file: null,
    onChange: () => undefined,
    required: true,
    error: 'Upload a PDF, JPG or PNG file.',
  },
}
