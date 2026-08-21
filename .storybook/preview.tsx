import type { Preview } from '@storybook/nextjs-vite'
import '../src/app/globals.css'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    },

    // Surface colors from src/ui/theme.css
    backgrounds: {
      options: {
        base: { name: 'Base', value: 'rgb(244 242 238)' },
        primary: { name: 'Primary', value: 'rgb(252 250 247)' },
        secondary: { name: 'Secondary', value: 'rgb(249 247 244)' },
        backdrop: { name: 'Backdrop', value: 'rgb(230 226 219)' },
      },
    },
  },

  initialGlobals: {
    backgrounds: { value: 'base' },
  },
};

export default preview;
