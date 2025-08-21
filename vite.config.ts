import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'core_host',
      remotes: {
        // Sample remote plugin. The URL will be the plugin's server URL.
        // 'stats_plugin_fe': 'http://localhost:5001/assets/remoteEntry.js'
      },
      shared: ['react', 'react-dom']
    })
  ],
  server: {
    proxy: {
      // Redirects API calls to the back-end to avoid CORS issues in development.
      '/api': 'http://localhost:8000'
    }
  }
})