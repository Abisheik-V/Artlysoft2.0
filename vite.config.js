import fs from 'node:fs'
import path from 'node:path'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

function githubPagesSpaFallback() {
  return {
    name: 'github-pages-spa-fallback',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist')
      const indexFile = path.join(distDir, 'index.html')
      const fallbackFile = path.join(distDir, '404.html')
      if (fs.existsSync(indexFile)) {
        fs.copyFileSync(indexFile, fallbackFile)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    githubPagesSpaFallback(),
  ],
  base: '/Artlysoft2.0/',
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor-react',
              test: /[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
            },
            {
              name: 'vendor-lottie',
              test: /[\\/]node_modules[\\/]lottie-web[\\/]/,
            },
            {
              name: 'vendor-animation',
              test: /[\\/]node_modules[\\/](gsap|aos|lenis)[\\/]/,
            },
            {
              name: 'vendor-motion',
              test: /[\\/]node_modules[\\/](motion|framer-motion|lucide-react)[\\/]/,
            },
            {
              name: 'vendor-three',
              test: /[\\/]node_modules[\\/]three[\\/]/,
            },
            {
              name: 'vendor-r3f',
              test: /[\\/]node_modules[\\/]@react-three[\\/]/,
            },
          ],
        },
      },
    },
  },
})
