import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' permite carregar via file:// no Electron e também servir como web/PWA
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { port: 5173, strictPort: true },
  build: { outDir: 'dist', emptyOutDir: true },
});
