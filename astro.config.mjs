import { defineConfig } from 'astro/config';

export default defineConfig({
  // Enable server-side rendering for interactive components
  output: 'static',
  vite: {
    ssr: {
      external: ['chart.js']
    }
  },
  integrations: [],
  // Optimize for Core Web Vitals
  image: {
    remotePatterns: [{ protocol: 'https' }]
  }
});
