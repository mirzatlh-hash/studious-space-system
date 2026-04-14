//ecommerce/frontend/vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Optional: for better production builds
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
  // For development only (optional proxy)
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',   // your local backend port
        changeOrigin: true,
        secure: false,
      },
    },
  },
})