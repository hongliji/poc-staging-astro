import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  base: '/poc-staging-astro',
  vite: {
    plugins: [tailwindcss()],
  },
});
