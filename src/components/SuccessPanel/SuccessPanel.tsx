import type { ReactNode } from 'react'
import './SuccessPanel.css'

export interface SuccessPanelProps {
  title: string
  children: ReactNode
}

/** The end-of-flow message. The title is the page's level 1 heading. */
export function SuccessPanel({ title, children }: SuccessPanelProps) {
  return (
    <div className="ui-success-panel">
      <h1 className="ui-success-panel__title">{title}</h1>
      {children}
    </div>
  )
}
