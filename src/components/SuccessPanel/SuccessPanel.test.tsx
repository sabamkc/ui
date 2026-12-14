import { render, screen } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'
import { SuccessPanel } from './SuccessPanel'

describe('SuccessPanel', () => {
  it('SuccessPanel title is a level 1 heading', () => {
    render(
      <SuccessPanel title="Thanks, your details are in this browser">
        <p>Nothing was sent anywhere.</p>
      </SuccessPanel>,
    )

    expect(
      screen.getByRole('heading', { level: 1, name: 'Thanks, your details are in this browser' }),
    ).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <SuccessPanel title="Thanks">
        <p>Nothing was sent anywhere.</p>
      </SuccessPanel>,
    )

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
