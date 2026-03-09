import { defineConfig } from 'vitest/config'
import path from 'path'

export default defineConfig({
  test: {
    environment: 'happy-dom',
    globals: true,
  },
  resolve: {
    alias: {
      // On force l'alias @ à pointer vers le dossier /app
      '@': path.resolve(__dirname, './app'),
      // Optionnel : si tu utilises aussi ~, ajoute-le
      '~': path.resolve(__dirname, './app')
    }
  }
})