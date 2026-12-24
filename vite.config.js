import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works unmodified whether it's served from a
// domain root or a GitHub Pages project path (https://<user>.github.io/<repo>/).
export default defineConfig({
  base: './',
  plugins: [react()],
})
