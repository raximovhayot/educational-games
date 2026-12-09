import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative asset paths, so the built site works from any folder or static host.
  base: './',
  test: { environment: 'node' },
} as never);
