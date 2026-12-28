import { defineConfig } from 'vite'

// Keep the build usable without the optional native CSS minifier.
export default defineConfig({ build: { cssMinify: false } })
