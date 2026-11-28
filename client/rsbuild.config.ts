import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export default defineConfig({
  plugins: [pluginReact()],
  server: {
    port: 3000,
    // While developing, send any /api request on to the backend on port 5000
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
  html: {
    title: 'Athreya Shashidhara',
    favicon: './src/assets/favicon.svg',
  },
});