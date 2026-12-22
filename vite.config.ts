import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // O GitHub Pages serve o site em /nao-pode/, não na raiz do domínio.
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    // Deixa o jogo instalável e guarda o site no aparelho, para abrir sem internet.
    VitePWA({
      registerType: 'autoUpdate',
      // Só registra: a versão nova vale na próxima abertura, sem recarregar no meio da partida.
      injectRegister: 'script-defer',
      manifest: {
        id: '/nao-pode/',
        name: 'Não Pode',
        short_name: 'Não Pode',
        description: 'Explique a palavra sem falar nenhuma das 5 proibidas.',
        lang: 'pt-BR',
        start_url: './',
        scope: './',
        display: 'standalone',
        background_color: '#ffc916',
        theme_color: '#ffc916',
        icons: [
          { src: 'icone-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icone-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'icone-recortavel-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{html,js,css,svg,woff2}'],
        globIgnores: ['**/*-{cyrillic,cyrillic-ext,vietnamese}-*'],
      },
    }),
  ],
});
