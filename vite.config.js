import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 的项目页在 /<仓库名>/ 子路径下，
// 用相对路径 base，构建出来的 JS/CSS 才不会 404。
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
})
