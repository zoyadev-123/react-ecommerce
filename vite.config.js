import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // './' makes every built file path relative. GitHub Pages serves the site from
  // /your-repo-name/, and relative paths work there whatever the repo is called.
  base: './',
})
