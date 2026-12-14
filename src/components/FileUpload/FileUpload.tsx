import { useRef } from 'react'
import { describedBy } from '../FormField/describedBy'
import { Button } from '../Button/Button'
import { FormField } from '../FormField/FormField'

export interface FileUploadProps {
  id: string
  label: string
  accept: string
  file: File | null
  onChange: (file: File | null) => void
  hint?: string
  error?: string
  required?: boolean
}

/** Whole kilobytes, rounded up so a small file never shows 0 KB. */
function toKilobytes(bytes: number): number {
  return Math.ceil(bytes / 1024)
}

/**
 * A file input that shows the chosen file's name and size, with a button to remove it.
 * It does not check the type or size. The form does that, so the rules stay with the app.
 */
export function FileUpload({
  id,
  label,
  accept,
  file,
  onChange,
  hint,
  error,
  required = false,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  function handleRemove() {
    // Clear the native input too, or it would keep showing the old file.
    if (inputRef.current) {
      inputRef.current.value = ''
      inputRef.current.focus()
    }
    onChange(null)
  }

  return (
    <FormField inputId={id} label={label} hint={hint} error={error} required={required}>
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={accept}
        onChange={(event) => onChange(event.target.files?.[0] ?? null)}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
      />
      {file && (
        <div>
          <span>{file.name}</span> <span>{`${toKilobytes(file.size)} KB`}</span>{' '}
          <Button variant="secondary" onClick={handleRemove}>
            Remove file
          </Button>
        </div>
      )}
    </FormField>
  )
}
