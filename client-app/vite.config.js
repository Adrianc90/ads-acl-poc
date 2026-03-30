import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // In dev, forward /api requests to the Spring Boot backend.
      // Keep VITE_API_BASE_URL empty (or unset) to use the proxy.
      '/api': 'http://localhost:8080',
    },
  },
});
