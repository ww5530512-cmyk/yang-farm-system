import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/yang-farm-system/',
  plugins: [react()],
})
