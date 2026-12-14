import { useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'
import './Modal.css'

export interface ModalProps {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
}

/** Elements a keyboard user can reach. Disabled controls and hidden inputs are left out. */
const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

/**
 * Keeps Tab and Shift+Tab inside the dialog. Tab from the last element wraps to the first,
 * and Shift+Tab from the first wraps to the last. If focus has somehow left the dialog,
 * the next Tab brings it back in.
 */
function trapTab(dialog: HTMLElement, event: KeyboardEvent) {
  const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE))
  const first = focusable.at(0)
  const last = focusable.at(-1)
  if (!first || !last) {
    // Nothing inside can take focus, so Tab must not move it off the dialog.
    event.preventDefault()
    return
  }
  const outside = !dialog.contains(document.activeElement)
  if (event.shiftKey && (outside || document.activeElement === first)) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && (outside || document.activeElement === last)) {
    event.preventDefault()
    first.focus()
  }
}

/**
 * A dialog drawn over the page. It is internal to the library and is not exported.
 *
 * On open, focus moves to the first focusable element, or to the dialog itself if
 * there is none. Escape calls onClose. On close, focus returns to the element that
 * had it before the dialog opened.
 */
export function Modal({ open, title, onClose, children }: ModalProps) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)

  // Move focus in when the dialog opens. Put it back where it was when the dialog closes.
  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement
    const target = dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE) ?? dialogRef.current
    target?.focus()
    return () => {
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [open])

  // A document listener, so Escape and Tab are handled even if focus has moved elsewhere.
  useEffect(() => {
    if (!open) return
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'Tab' && dialogRef.current) {
        trapTab(dialogRef.current, event)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="ui-modal-backdrop">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="ui-modal"
      >
        <h2 id={titleId} className="ui-modal__title">
          {title}
        </h2>
        {children}
      </div>
    </div>
  )
}
