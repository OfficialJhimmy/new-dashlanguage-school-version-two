// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vitejs.dev/config/
// export default defineConfig({
//   base: "https://dashlanguageschool.com.ng",
//   plugins: [react()],
// })

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: "https://dashlanguageschool.com.ng",
  plugins: [react()],
  server: {
    proxy: {
      // Proxy API requests to the backend
      '/api': {
        target: 'https://dashlanguageschool.com.ng',
        changeOrigin: true,
        secure: true, // If the target server uses HTTPS but has an invalid certificate
      },
      // Proxy other requests to the backend
      '/assets': {
        target: 'https://dashlanguageschool.com.ng',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
