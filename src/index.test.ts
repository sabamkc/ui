import { describe, expect, it } from 'vitest'
import * as ui from './index'

const COMPONENTS = [
  'Stepper',
  'StepActions',
  'FormSection',
  'FormField',
  'TextField',
  'EmailField',
  'DateField',
  'Select',
  'MultiSelect',
  'RadioGroup',
  'CheckboxGroup',
  'Checkbox',
  'Switch',
  'RangeSlider',
  'FileUpload',
  'ErrorSummary',
  'Alert',
  'Button',
  'ConfirmDialog',
  'ReviewSummary',
  'SuccessPanel',
].sort()

describe('package entry point', () => {
  it('exports exactly the 21 components', () => {
    const exported = Object.keys(ui)
      .filter((name) => /^[A-Z]/.test(name))
      .sort()

    expect(exported).toEqual(COMPONENTS)
  })

  it('exports every component as a function', () => {
    for (const name of COMPONENTS) {
      expect(Reflect.get(ui, name)).toBeTypeOf('function')
    }
  })

  it('does not export Modal, which is internal', () => {
    expect(Object.keys(ui)).not.toContain('Modal')
  })
})
