import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

const fromRoot = (file: string) => fileURLToPath(new URL(file, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  // Em subpasta (GitHub Pages) o fluxo define VITE_BASE; em desenvolvimento fica '/'.
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fromRoot('./src'),
    },
  },
  build: {
    // Páginas próprias: início, sobre nós e contacto.
    rollupOptions: {
      input: {
        main: fromRoot('./index.html'),
        sobre: fromRoot('./sobre.html'),
        contacto: fromRoot('./contacto.html'),
      },
    },
  },
})
