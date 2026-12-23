import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { basePath, previewImageUrl } from './scripts/site-url.mjs'
import { handleDemoRequest } from './api/demo.js'

// The live site answers api/demo.php with public/api/demo.php. During dev and
// preview this Node handler answers the same address (and api/demo).
const demoRoutes = new Set([`${basePath}api/demo`, `${basePath}api/demo.php`])

function registerDemoRoute(server) {
  const settings = loadEnv(server.config.mode, server.config.envDir, 'DEMO_SMTP_')
  server.middlewares.use((req, res, next) => {
    if (demoRoutes.has(req.url?.split('?')[0])) return handleDemoRequest(req, res, settings)
    next()
  })
}

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    { name: 'demo-enquiries', configureServer: registerDemoRoute, configurePreviewServer: registerDemoRoute },
    {
      name: 'social-preview-url',
      transformIndexHtml: {
        order: 'pre',
        handler: (html) => html.replaceAll('%SOCIAL_PREVIEW_URL%', previewImageUrl),
      },
    },
  ],
})
