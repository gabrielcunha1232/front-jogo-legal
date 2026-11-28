import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Em dev, o Vite faz proxy para o Spring: o navegador fala só com localhost:5173,
// então não precisamos de CORS no backend para REST. O WebSocket também passa pelo proxy.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const backend = env.VITE_BACKEND_URL ?? 'http://localhost:8080'

  return {
    plugins: [react(), tailwindcss()],
    server: {
      port: 5173,
      proxy: {
        '/api': { target: backend, changeOrigin: true },
        '/ws-secret-hitler': { target: backend, ws: true, changeOrigin: true },
      },
    },
  }
})
