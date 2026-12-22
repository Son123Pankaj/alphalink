import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { basePath, previewImageUrl } from './scripts/site-url.mjs'

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'social-preview-url',
      transformIndexHtml: {
        order: 'pre',
        handler: (html) => html.replaceAll('%SOCIAL_PREVIEW_URL%', previewImageUrl),
      },
    },
  ],
})
