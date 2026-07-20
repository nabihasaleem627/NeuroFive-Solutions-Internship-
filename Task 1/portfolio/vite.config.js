import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' makes the production build deployable to GitHub Pages, Vercel and
// Netlify without knowing the final repo name / URL path ahead of time.
// (Vercel/Netlify serve at the domain root, so './' works there too.)
export default defineConfig({
  base: './',
  plugins: [react()],
})
