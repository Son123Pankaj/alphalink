// Build step that runs after `vite build` and the SSR build of src/entry-server.jsx.
//
// The app is a client-rendered React page, so the HTML that `vite build` emits has
// an empty <div id="root">. Crawlers and SEO tools that do not run JavaScript saw
// no headings, text or links. This script:
//   1. renders the app to HTML and puts it inside #root (the browser then hydrates it),
//   2. adds the canonical URL, og:url, absolute image URLs and JSON-LD,
//   3. writes robots.txt, sitemap.xml, llms.txt and llms-full.txt into dist/.
//
// The production origin comes from seo.config.json ("siteUrl") or the SITE_URL
// environment variable. Without it, everything that needs an absolute URL is
// skipped and a warning is printed.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const config = JSON.parse(fs.readFileSync(path.join(root, 'seo.config.json'), 'utf8'))
const siteUrl = String(process.env.SITE_URL ?? config.siteUrl ?? '')
  .trim()
  .replace(/\/+$/, '')

if (siteUrl && !/^https:\/\/[a-z0-9.-]+(:\d+)?$/i.test(siteUrl)) {
  throw new Error(
    `siteUrl must be an https origin with no path, e.g. https://example.com (got "${siteUrl}")`,
  )
}
const abs = (p) => (siteUrl ? `${siteUrl}${p}` : p)
const homeUrl = abs('/')

// ---------------------------------------------------------------------------
// 1. Render the app into the HTML template
// ---------------------------------------------------------------------------
const { render, siteContent } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
)
const templatePath = path.join(distDir, 'index.html')
let html = fs.readFileSync(templatePath, 'utf8')
const appHtml = render()

const rootTag = '<div id="root"></div>'
if (!html.includes(rootTag)) throw new Error('Could not find empty #root in dist/index.html')
html = html.replace(rootTag, `<div id="root">${appHtml}</div>`)

const decode = (s) =>
  s
    .replace(/<!--.*?-->/gs, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()

const title = decode(html.match(/<title>(.*?)<\/title>/s)[1])
const description = decode(html.match(/<meta\s+name="description"\s+content="([^"]*)"/s)[1])

// FAQ question/answer pairs, read back from the rendered page so llms-full.txt
// repeats exactly what visitors see.
const faqSection = appHtml.match(/<section id="faq".*?<\/section>/s)?.[0] ?? ''
const faqs = [...faqSection.matchAll(/<h3[^>]*>(.*?)<\/h3>\s*<p[^>]*>(.*?)<\/p>/gs)].map(
  ([, q, a]) => ({ q: decode(q), a: decode(a) }),
)

// ---------------------------------------------------------------------------
// 2. Head tags that need the production origin, and JSON-LD
// ---------------------------------------------------------------------------
const org = {
  '@type': 'Organization',
  '@id': `${homeUrl}#organization`,
  name: 'Avyukta Intellicall',
  url: siteUrl ? homeUrl : undefined,
  logo: siteUrl ? abs('/icon-512.png') : undefined,
  email: 'leads@avyukta.in',
  telephone: '+91-8560000600',
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'A-26, Laxminarayan Vihar, Vande Mataram Marg, near Kotecha Building, Bharat Mata Circle',
    addressLocality: 'Jaipur',
    addressRegion: 'Rajasthan',
    postalCode: '302020',
    addressCountry: 'IN',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: '+91-8560000600',
      email: 'leads@avyukta.in',
      availableLanguage: ['en', 'hi'],
    },
  ],
}

const graph = [
  org,
  {
    '@type': 'WebSite',
    '@id': `${homeUrl}#website`,
    url: siteUrl ? homeUrl : undefined,
    name: 'Avyukta 911 Command Center',
    inLanguage: 'en',
    publisher: { '@id': `${homeUrl}#organization` },
  },
  {
    '@type': 'WebPage',
    '@id': `${homeUrl}#webpage`,
    url: siteUrl ? homeUrl : undefined,
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': `${homeUrl}#website` },
    about: { '@id': `${homeUrl}#service` },
    primaryImageOfPage: siteUrl ? abs('/og-image.png') : undefined,
  },
  {
    '@type': 'Service',
    '@id': `${homeUrl}#service`,
    name: 'Avyukta 911 Command Center',
    description:
      'Public safety platform combining computer-aided dispatch (CAD) for 911 operators, citizen SOS and response-partner apps for Android and iOS, AI video analytics on IP/RTSP CCTV cameras, ANPR e-challan workflows and indoor AI HRMS monitoring.',
    provider: { '@id': `${homeUrl}#organization` },
    serviceType: [
      'Emergency dispatch software',
      'Computer-aided dispatch (CAD)',
      'Smart city AI video analytics',
      'ANPR e-challan management',
      'Citizen SOS mobile app',
      'Indoor AI HRMS monitoring',
    ],
  },
]
const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)
  // keep "</script>" or "<!--" in data from ending the script element
  .replace(/</g, '\\u003c')

let headTags = `    <script type="application/ld+json">\n${jsonLd}\n    </script>\n`
if (siteUrl) {
  headTags =
    `    <link rel="canonical" href="${homeUrl}" />\n` +
    `    <meta property="og:url" content="${homeUrl}" />\n` +
    headTags
  html = html.replaceAll('content="/og-image.png"', `content="${abs('/og-image.png')}"`)
}
html = html.replace('</head>', `${headTags}  </head>`)
fs.writeFileSync(templatePath, html)

// ---------------------------------------------------------------------------
// 3. robots.txt, sitemap.xml, llms.txt, llms-full.txt
// ---------------------------------------------------------------------------
const write = (name, body) => fs.writeFileSync(path.join(distDir, name), body)

write(
  'robots.txt',
  [
    '# Avyukta 911 Command Center',
    '# The whole site is public marketing content; nothing is blocked.',
    'User-agent: *',
    'Allow: /',
    ...(siteUrl ? ['', `Sitemap: ${abs('/sitemap.xml')}`] : []),
    '',
  ].join('\n'),
)

if (siteUrl) {
  // One indexable URL: every section is an in-page #anchor of the home page.
  write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${homeUrl}</loc>
  </url>
</urlset>
`,
  )
}

const sections = [
  ['Platform overview', '#overview', 'How intake, CAD dispatch and field response fit together'],
  ['AI Vision & E-Challan suite', '#ai-vision', 'Outdoor CCTV AI, the six-stage ANPR e-challan workflow, and indoor AI HRMS'],
  ['Core features', '#features', 'Live CAD map, AI call triage, voice ticketing, disaster broadcast, analytics and exports'],
  ['How it works', '#how-it-works', 'Six steps from a citizen SOS to an audited resolution'],
  ['Software showcase', '#showcase', 'Screens from the citizen app, partner terminal, operator CAD and Super Admin console'],
  ['Video demos', '#demos', 'Recorded walkthroughs of the SOS app and the AI CCTV command wall'],
  ['Ecosystem', '#ecosystem', 'Citizen app, operator CAD, response partner terminal and Super Admin roles'],
  ['Use cases', '#use-cases', 'Municipal 911 centers, disaster warning, multi-agency response, low-connectivity intake'],
  ['Security & audit', '#security', 'Role-based access, audit trails, encryption and app permissions'],
  ['FAQ', '#faq', 'Short answers about the platform'],
  ['Request a demo', '#demo', 'Contact form and WhatsApp/phone options'],
]

const intro = `# Avyukta 911 Command Center

> ${description}

Avyukta 911 Command Center is built by Avyukta Intellicall (Jaipur, Rajasthan, India). This is a single-page website; each link below points to a section of the home page.
`

const contact = `## Contact

- Phone / WhatsApp (India): +91 85600 00600
- Email: leads@avyukta.in
- Address: A-26, Laxminarayan Vihar, Vande Mataram Marg, near Kotecha Building, Bharat Mata Circle, Jaipur, Rajasthan 302020, India
`

write(
  'llms.txt',
  `${intro}
## Website sections

${sections.map(([name, hash, note]) => `- [${name}](${abs('/' + hash)}): ${note}`).join('\n')}

## Optional

- [Full product description](${abs('/llms-full.txt')}): All features, workflows and FAQs as plain text

${contact}`,
)

const list = (items, a, b) => items.map((x) => `- **${x[a]}**: ${x[b]}`).join('\n')
const c = siteContent

write(
  'llms-full.txt',
  `${intro}
Home page: ${homeUrl}

## Core features

${list(c.CORE_FEATURES, 'title', 'description')}

## Outdoor AI vision scenarios

${list(c.OUTDOOR_VISION_SCENARIOS, 'title', 'description')}

## ANPR e-challan workflow

${c.ECHALLAN_STAGES.map((s) => `${Number(s.step)}. **${s.title}**: ${s.points.join('; ')}`).join('\n')}

## Indoor AI HRMS

${list(c.INDOOR_HRMS_ITEMS, 'title', 'description')}

## Hardware and streaming pipeline

${c.HARDWARE_PIPELINE.map((s) => `${Number(s.stage)}. **${s.title}**: ${s.spec}`).join('\n')}

## How an emergency is handled

${c.WORKFLOW_STEPS.map((s) => `${Number(s.step)}. **${s.title}**: ${s.summary}`).join('\n')}

## Platform roles

${list(c.ECOSYSTEM_NODES, 'role', 'description')}

## Use cases

${list(c.USE_CASES, 'title', 'description')}

## Security and audit

${list(c.SECURITY_CONTROLS, 'title', 'description')}

## Frequently asked questions

${faqs.map(({ q, a }) => `### ${q}\n\n${a}`).join('\n\n')}

${contact}`,
)

fs.rmSync(ssrDir, { recursive: true, force: true })

console.log(
  `prerender: ${(appHtml.length / 1024).toFixed(0)} KB of HTML, ${faqs.length} FAQs, ` +
    `files: index.html, robots.txt, llms.txt, llms-full.txt${siteUrl ? ', sitemap.xml' : ''}`,
)
if (!siteUrl) {
  console.warn(
    '\nprerender WARNING: no production URL set. Canonical link, og:url, absolute image URLs\n' +
      'and sitemap.xml were skipped. Set "siteUrl" in seo.config.json (e.g. https://example.com)\n' +
      'or the SITE_URL environment variable, then rebuild.\n',
  )
}
