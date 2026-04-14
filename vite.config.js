import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    proxy: {
      '/contact.php': {
        target: 'http://localhost',
        rewrite: (path) => '/accountancy-app/dist' + path,
      },
    },
  },
})
