import { defineMain } from '@storybook/react-vite/node'

// The published Storybook is served from https://sabamkc.github.io/ui/, so its assets
// need that base path. CI sets STORYBOOK_BASE to /ui/. Local builds and the dev server
// keep the root path.
const base = process.env.STORYBOOK_BASE ?? '/'

export default defineMain({
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-a11y'],
  viteFinal: (config) => ({ ...config, base }),
})
