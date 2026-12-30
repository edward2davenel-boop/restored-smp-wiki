import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: './' makes the built site work from any sub-path, such as
// https://<user>.github.io/<repo>/ on GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), cloudflare()],
  server: { port: 5173, strictPort: false },
})
