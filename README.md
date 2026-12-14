# @sabamkc/ui

Accessible React form components with design tokens. Built with TypeScript and tested with axe against WCAG 2.2 AA.

- **Storybook:** https://sabamkc.github.io/ui/ has every component with its examples and accessibility checks.
- **npm:** https://www.npmjs.com/package/@sabamkc/ui

## Install

```sh
npm install @sabamkc/ui
```

The package needs React 19 (`react` and `react-dom` `^19.3.1`), which your app provides.

## Use

Import the stylesheet once in your app, then import the components:

```tsx
import '@sabamkc/ui/style.css'
import { Button, TextField } from '@sabamkc/ui'
import { useState } from 'react'

export function NameForm() {
  const [name, setName] = useState('')
  return (
    <>
      <TextField
        id="full-name"
        label="Full name"
        value={name}
        onChange={setName}
        autoComplete="name"
      />
      <Button>Save</Button>
    </>
  )
}
```

Every component and its props type are exported from the package root.

## Components

- **Fields:** `TextField`, `EmailField`, `DateField`, `Select`, `MultiSelect`, `RadioGroup`, `CheckboxGroup`, `Checkbox`, `Switch`, `RangeSlider`, `FileUpload`
- **Structure:** `FormField`, `FormSection`, `Stepper`, `StepActions`
- **Feedback and actions:** `Button`, `Alert`, `ErrorSummary`, `ConfirmDialog`, `ReviewSummary`, `SuccessPanel`

## Notes

- Fields are controlled: you own the value and the change handler.
- The library has no router dependency. `ReviewSummary` takes a `renderLink` prop, so you can pass your router's link component.
- The library sets no page styles. Your app owns the body font and colours.
- Colours come from `--ui-*` CSS custom properties, with light and dark values. Override them in your own CSS to re-theme.

## Development

Use Node 24.23.0, which `.nvmrc` pins:

```sh
nvm use
npm ci
npm run storybook   # component documentation at http://localhost:6006
npm run check       # format, lint, types, tests with coverage, and the library build
```

## License

MIT. See [LICENSE](./LICENSE).
