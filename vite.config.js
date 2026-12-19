import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
  // Relative base so the built site works from any subpath
  // (GitHub Pages, Netlify, plain static hosting, etc.).
  base: './',
});
