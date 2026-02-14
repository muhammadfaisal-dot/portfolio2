import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
// Use VITE_BASE_URL when deploying to a subdirectory (e.g. Hostinger). Example: VITE_BASE_URL=/portfolio/
export default defineConfig({
  base: process.env.VITE_BASE_URL || '/',
  plugins: [react(), tailwindcss()],
  publicDir: path.resolve(__dirname, '../public'),
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'router': ['react-router-dom'],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
})
