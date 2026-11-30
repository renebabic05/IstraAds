import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Lokalni pregled: /en ili /marketing-pula otvara istu stranicu kao na Vercelu (bez završne kose crte).
const cleanUrls = {
  name: 'clean-urls',
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      const [path, query] = req.url.split('?')
      if (/^\/[a-z0-9/-]*[a-z0-9]$/.test(path) && existsSync(resolve('dist', `.${path}`, 'index.html'))) {
        req.url = `${path}/${query ? `?${query}` : ''}`
      }
      next()
    })
  }
}

export default defineConfig({
  plugins: [vue(), cleanUrls]
})
