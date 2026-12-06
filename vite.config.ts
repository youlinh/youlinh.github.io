import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react()],
  build: {
    outDir: mode === 'pages' ? 'dist-pages' : 'dist',
    manifest: true,
    rollupOptions: { output: { manualChunks(id) { if (id.endsWith('/three/build/three.core.js')) return 'three-core' } } },
  },
  server: {
    allowedHosts: true,
    proxy: { '/socket': { target: 'ws://127.0.0.1:3001', ws: true } },
  },
}))
