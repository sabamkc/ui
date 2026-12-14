import { render, screen } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'
import { FormSection } from './FormSection'

describe('FormSection', () => {
  it('FormSection is named by its heading', () => {
    render(
      <FormSection title="Contact details">
        <p>Fields go here.</p>
      </FormSection>,
    )

    expect(screen.getByRole('region', { name: 'Contact details' })).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <FormSection title="Contact details">
        <p>Fields go here.</p>
      </FormSection>,
    )

    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    })
    expect(results.violations).toEqual([])
  })
})
