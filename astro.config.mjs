import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  vite: {
    ssr: {
      external: ['chart.js']
    }
  },
  image: {
    remotePatterns: [{ protocol: 'https' }]
  }
});