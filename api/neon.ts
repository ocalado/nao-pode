import { defineConfig } from '@neon/config/v1';

export default defineConfig({
  functions: {
    cartas: {
      name: 'API de cartas do Não Pode',
      source: 'src/index.ts',
      env: {
        CODIGO_SECRETO: { value: process.env.CODIGO_SECRETO, required: true },
      },
    },
  },
});
