import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { FileUpload } from './FileUpload'

const passport = new File(['%PDF-1.4'], 'passport.pdf', { type: 'application/pdf' })
const largeScan = new File([new Uint8Array(2048)], 'scan.pdf', { type: 'application/pdf' })

describe('FileUpload', () => {
  it('sets the accept attribute', () => {
    render(
      <FileUpload
        id="document"
        label="Document"
        accept=".pdf,.jpg,.png"
        file={null}
        onChange={vi.fn()}
      />,
    )

    expect(screen.getByLabelText('Document')).toHaveAttribute('accept', '.pdf,.jpg,.png')
  })

  it('shows the selected file name', () => {
    render(
      <FileUpload
        id="document"
        label="Document"
        accept=".pdf"
        file={passport}
        onChange={vi.fn()}
      />,
    )

    expect(screen.getByText('passport.pdf')).toBeInTheDocument()
  })

  it('shows the file size in KB', () => {
    render(
      <FileUpload
        id="document"
        label="Document"
        accept=".pdf"
        file={largeScan}
        onChange={vi.fn()}
      />,
    )

    expect(screen.getByText('2 KB')).toBeInTheDocument()
  })

  it('shows no remove button without a file', () => {
    render(
      <FileUpload id="document" label="Document" accept=".pdf" file={null} onChange={vi.fn()} />,
    )

    expect(screen.queryByRole('button', { name: 'Remove file' })).not.toBeInTheDocument()
  })

  it('calls onChange with the chosen file', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <FileUpload id="document" label="Document" accept=".pdf" file={null} onChange={onChange} />,
    )

    await user.upload(screen.getByLabelText('Document'), passport)

    expect(onChange).toHaveBeenCalledWith(passport)
  })

  it('Remove file calls onChange with null', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <FileUpload
        id="document"
        label="Document"
        accept=".pdf"
        file={passport}
        onChange={onChange}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Remove file' }))

    expect(onChange).toHaveBeenCalledWith(null)
  })

  it('Remove file returns focus to the input', async () => {
    const user = userEvent.setup()
    render(
      <FileUpload
        id="document"
        label="Document"
        accept=".pdf"
        file={passport}
        onChange={vi.fn()}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Remove file' }))

    expect(screen.getByLabelText('Document')).toHaveFocus()
  })

  it('calls onChange with null when no file is selected', () => {
    const onChange = vi.fn()
    render(
      <FileUpload id="document" label="Document" accept=".pdf" file={null} onChange={onChange} />,
    )
    const input = screen.getByLabelText('Document')

    fireEvent.change(input, { target: { files: [] } })
    fireEvent.change(input, { target: { files: null } })

    expect(onChange).toHaveBeenNthCalledWith(1, null)
    expect(onChange).toHaveBeenNthCalledWith(2, null)
  })

  it('links the error', () => {
    render(
      <FileUpload
        id="document"
        label="Document"
        accept=".pdf"
        file={null}
        onChange={vi.fn()}
        error="Upload a PDF, JPG or PNG file."
      />,
    )

    const input = screen.getByLabelText('Document')
    expect(input).toHaveAccessibleDescription('Upload a PDF, JPG or PNG file.')
    expect(input).toHaveAttribute('aria-invalid', 'true')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <FileUpload
        id="document"
        label="Document"
        accept=".pdf"
        file={passport}
        onChange={vi.fn()}
        hint="PDF, JPG or PNG, up to 5 MB."
      />,
    )

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
