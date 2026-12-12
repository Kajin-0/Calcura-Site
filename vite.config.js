import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    // Even the smallest STIX subsets must be same-origin files under font-src 'self'.
    assetsInlineLimit: (file) => /\.woff2?$/i.test(file) ? false : undefined,
    rollupOptions: {
      input: {
        home: 'index.html',
        classroom: 'classroom/index.html',
        contact: 'contact/index.html',
        privacy: 'privacy/index.html',
        terms: 'terms/index.html',
        notFound: '404.html',
      },
    },
  },
});
