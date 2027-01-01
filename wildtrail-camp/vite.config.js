import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

export default defineConfig(({ mode }) => ({
  base: './',
  server: { host: '0.0.0.0', port: 5173, strictPort: true },
  plugins: mode === 'portable' ? [viteSingleFile()] : [],
  build: { outDir: mode === 'portable' ? 'portable' : 'dist' },
}));
