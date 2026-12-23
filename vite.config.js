import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Caminhos relativos: o build funciona em qualquer endereço do GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [react()],
})
