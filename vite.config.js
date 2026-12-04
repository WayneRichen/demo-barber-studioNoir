import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base: './' 讓建置結果可直接部署到 GitHub Pages 的任何 repo 路徑
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
