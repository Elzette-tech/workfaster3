import { resolve, join } from 'path'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()]
  },
  preload: {
    plugins: [externalizeDepsPlugin()]
  },
  renderer: {
    root: join(__dirname, 'src/renderer'),   // 👈 tell vite where index.html lives
    build: {
      outDir: join(__dirname, 'out/renderer'), // 👈 force output path
      emptyOutDir: true                        // 👈 clean folder before build
    },
    resolve: {
      alias: {
        '@renderer': resolve('src/renderer/src')
      }
    },
    plugins: [react()]
  }
})