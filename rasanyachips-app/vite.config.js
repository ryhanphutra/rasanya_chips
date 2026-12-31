import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Default base '/' untuk Vercel; XAMPP deploy memakai VITE_BASE_PATH='/rasanyachips/'
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1/rasanyachips',
        changeOrigin: true,
      },
      '/rasanyachips/api': {
        target: 'http://127.0.0.1',
        changeOrigin: true,
      },
      '/rasanyachips/uploads': {
        target: 'http://127.0.0.1',
        changeOrigin: true,
      },
    },
  },
});
