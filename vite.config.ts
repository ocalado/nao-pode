import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // O GitHub Pages serve o site em /nao-pode/, não na raiz do domínio.
  base: './',
  plugins: [react(), tailwindcss()],
});
