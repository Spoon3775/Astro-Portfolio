import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://spoon3775.dev',
  vite: {
    plugins: [tailwindcss()],
  },
});
