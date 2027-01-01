import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'

// https://vite.dev/config/
export default defineConfig(({ command, isSsrBuild }) => ({
  base: '/',
  plugins: [command === 'serve' && inspectAttr(), react()],
  build: { assetsInlineLimit: 0, copyPublicDir: !isSsrBuild },
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
