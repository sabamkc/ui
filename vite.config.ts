/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// `npm run build` runs in library mode, which packages src/index.ts into dist/.
// Storybook and the tests use the default mode, so the library settings never reach them.
export default defineConfig(({ mode }) => {
  if (mode === 'library') {
    return {
      plugins: [react()],
      build: {
        lib: {
          entry: 'src/index.ts',
          formats: ['es'],
          fileName: 'index',
          cssFileName: 'style',
        },
        rollupOptions: {
          // The app supplies React, so the library must not bundle its own copy.
          external: ['react', 'react-dom', 'react/jsx-runtime'],
        },
      },
    }
  }

  // Vitest runs component tests in jsdom, a simulated browser DOM.
  return {
    plugins: [react()],
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
    },
  }
})
