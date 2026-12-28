import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base = process.env.GITHUB_ACTIONS === 'true' && repository ? `/${repository}/` : '/'

export default defineConfig({
  plugins: [react()],
  base,
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/three/')) return 'three'
          if (id.includes('/node_modules/@react-three/fiber/')) return 'react-three-fiber'
          if (id.includes('/node_modules/@react-three/drei/')) return 'react-three-drei'
          if (id.includes('/node_modules/gsap/')) return 'gsap'
          if (id.includes('/node_modules/framer-motion/')) return 'framer-motion'
          return undefined
        },
      },
    },
  },
})
