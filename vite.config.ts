import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 关键修改：GitHub Pages 的路径通常是 /仓库名/
  // 如果你的仓库名是 vehicle-manager-final，这里就填 /vehicle-manager-final/
  base: '/vehicle-manager-final/', 
})
