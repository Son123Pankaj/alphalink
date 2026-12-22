import { readFileSync } from 'node:fs'

const config = JSON.parse(readFileSync(new URL('../seo.config.json', import.meta.url), 'utf8'))
export const siteUrl = String(process.env.SITE_URL ?? config.siteUrl ?? '').trim().replace(/\/+$/, '')
export const basePath = siteUrl ? new URL(siteUrl).pathname.replace(/\/?$/, '/') : '/'

if (siteUrl) {
  const url = new URL(siteUrl)
  if (url.protocol !== 'https:' || url.search || url.hash || url.username || url.password ||
      ['localhost', '0.0.0.0', '[::1]'].includes(url.hostname) || url.hostname.startsWith('127.')) {
    throw new Error('SITE_URL must be a public HTTPS deployment URL, optionally including its path.')
  }
}

export const previewImageUrl = `${siteUrl}/og-image.png`
