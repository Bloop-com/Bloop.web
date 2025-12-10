import type { Preview } from '@storybook/nextjs-vite';
import { ThemeProvider } from '../src/providers';
import '../src/app/globals.css';
import 'material-symbols/rounded.css';
import React from 'react';

const preview: Preview = {
  decorators: [
    (Story) => {
      return React.createElement(
        ThemeProvider,
        { disableStoragePersistence: true },
        React.createElement('div', { className: 'p-4' },
          React.createElement(Story, null)
        )
      );
    },
  ],
  parameters: {
    backgrounds: { disable: true },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;