import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages serves a project site under /<repo>/. Set SITE_BASE=/ for a custom domain.
export default defineConfig({
  base: process.env.SITE_BASE ?? '/profile/',
  plugins: [react(), tailwindcss()],
  // Fixed at build time, so the prerendered page and the browser agree (no hydration mismatch at New Year).
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
})
