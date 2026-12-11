import { renderToString } from 'react-dom/server'
import App from './App.jsx'

// Used only at build time by scripts/prerender.mjs to turn the app into static
// HTML, so crawlers and link previews get real headings, text and links.
export function render() {
  return renderToString(<App />)
}

// Product copy, reused by the prerender step to build llms-full.txt from the
// same source the page renders, so the two cannot drift apart.
export * as siteContent from './data/siteContent.js'
