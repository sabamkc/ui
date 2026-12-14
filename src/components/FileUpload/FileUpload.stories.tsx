import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { FileUpload } from './FileUpload'
import type { FileUploadProps } from './FileUpload'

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

type InteractiveProps = Omit<FileUploadProps, 'file' | 'onChange'>

/** Keeps the chosen file in state, so Choose, Remove and focus can be tried in a browser. */
function InteractiveFileUpload({ id, label, accept, hint }: InteractiveProps) {
  const [file, setFile] = useState<File | null>(null)
  return (
    <FileUpload id={id} label={label} accept={accept} hint={hint} file={file} onChange={setFile} />
  )
}

export const Interactive: Story = {
  args: {
    id: 'document',
    label: 'Document',
    accept: '.pdf,.jpg,.png',
    file: null,
    onChange: () => undefined,
    hint: 'PDF, JPG or PNG, up to 5 MB.',
  },
  render: (args) => (
    <InteractiveFileUpload id={args.id} label={args.label} accept={args.accept} hint={args.hint} />
  ),
}
