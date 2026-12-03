import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    open: true,
  },
  // resolve: настройка путей для импортов
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'), // Настройка алиаса @ на папку src
    },
  },
  test: { // <--- Добавить
      globals: true,       // Чтобы использовать describe, it, expect без импорта
      environment: 'jsdom', // Эмуляция браузера
      setupFiles: './src/setupTests.ts', // Файл с настройками
  },
})
