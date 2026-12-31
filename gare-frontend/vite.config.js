import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // send /api calls to the Python backend
  server: {
    proxy: { '/api': 'http://127.0.0.1:8000' },
  },
})