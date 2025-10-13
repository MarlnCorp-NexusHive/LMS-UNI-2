import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: process.env.NODE_ENV === 'production' ? '/LMS-UNI-2-api-inti/' : '/',
  server: {
    proxy: {
      '/api': {
        target: 'http://lms-uat-1675532828.me-central-1.elb.amazonaws.com',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, '/api')
      },
      '/rbac': {
        target: 'http://lms-uat-1675532828.me-central-1.elb.amazonaws.com',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/rbac/, '/rbac')
      },
      '/tenant-api': {
        target: 'http://ec2-51-112-255-103.me-central-1.compute.amazonaws.com:8085',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/tenant-api/, '/api/v1')
      }
    }
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          ui: ['lucide-react', 'framer-motion'],
          charts: ['recharts']
        }
      }
    }
  }
})
