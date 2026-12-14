// @vitest-environment node
/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// Read the file from disk. Vitest returns an empty string for ?raw imports of CSS.
const tokens = readFileSync(new URL('./tokens.css', import.meta.url), 'utf8')

const REQUIRED_TOKENS = [
  '--ui-color-text',
  '--ui-color-text-muted',
  '--ui-color-bg',
  '--ui-color-surface',
  '--ui-color-border',
  '--ui-color-primary',
  '--ui-color-primary-text',
  '--ui-color-focus',
  '--ui-color-error',
  '--ui-color-success',
  '--ui-color-info',
  '--ui-color-overlay',
  '--ui-radius',
  '--ui-space-1',
  '--ui-space-2',
  '--ui-space-3',
  '--ui-space-4',
  '--ui-font-family',
]

describe('design tokens', () => {
  it('defines every required token', () => {
    for (const name of REQUIRED_TOKENS) {
      expect(tokens).toContain(`${name}:`)
    }
  })
})
