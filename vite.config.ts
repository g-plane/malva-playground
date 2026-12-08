import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

export default defineConfig({
  worker: {
    format: 'es',
  },
  plugins: [svelte()],
})
