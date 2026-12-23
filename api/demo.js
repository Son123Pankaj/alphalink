import { readFileSync } from 'node:fs'
import nodemailer from 'nodemailer'
import { demoFields, validateDemoRequest } from '../src/data/demoRequest.js'

const demoMailbox = 'pankaj.t@avyukta.in' // receives every demo request
const defaultSender = 'leads@avyukta.in'
const maxBytes = 24 * 1024
const logoFile = new URL('../public/api/avyukta-email-logo.png', import.meta.url) // shown at the top of the email
const logoCid = 'avyukta-logo@avyukta.in'
let logo

function readLogo() {
  if (logo === undefined) {
    try {
      logo = readFileSync(logoFile)
    } catch (error) {
      console.error('Demo email logo not found, sending without it', error.code)
      logo = null
    }
  }
  return logo
}

function htmlText(value) {
  return String(value).replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`)
}

function receivedTime() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true })
      .formatToParts(new Date())
      .map(({ type, value }) => [type, value]),
  )
  return `${parts.day} ${parts.month} ${parts.year}, ${parts.hour}:${parts.minute} ${parts.dayPeriod.toLowerCase()} IST`
}

// The email as the team sees it. Keep in step with email_html in public/api/demo.php.
function emailHtml(details, received, page, withLogo) {
  const cell = 'padding:10px 0;border-bottom:1px solid #eceff3;vertical-align:top;'
  const row = (label, value) =>
    `<tr><td style="${cell}width:140px;color:#6b7280;font-size:14px">${htmlText(label)}</td><td style="${cell}color:#111827;font-size:15px;word-break:break-word">${value}</td></tr>`
  const link = (href, text) => `<a href="${htmlText(href)}" style="color:#b84d06;text-decoration:underline">${htmlText(text)}</a>`
  const header = withLogo
    ? `<img src="cid:${logoCid}" width="240" height="59" alt="Avyukta Intellicall" style="display:block;border:0;width:240px;height:auto">`
    : '<span style="font-size:22px;font-weight:bold;color:#111827">Avyukta Intellicall</span>'
  return (
    '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    `<title>${htmlText(`911 Command Center demo request: ${details.name}`)}</title></head>` +
    '<body style="margin:0;padding:0;background:#f3f4f6">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6"><tr><td align="center" style="padding:24px 12px">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;font-family:Arial,Helvetica,sans-serif">' +
    `<tr><td style="padding:24px 28px;border-bottom:3px solid #b84d06">${header}</td></tr>` +
    '<tr><td style="padding:24px 28px 8px">' +
    '<h1 style="margin:0 0 6px;font-size:20px;line-height:1.3;color:#111827">New demo request</h1>' +
    '<p style="margin:0;font-size:14px;line-height:1.5;color:#4b5563">Sent from the demo form on the 911 Command Center page.</p>' +
    '</td></tr>' +
    '<tr><td style="padding:8px 28px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">' +
    row('Full name', htmlText(details.name)) +
    row('Organization', htmlText(details.company)) +
    row('Email address', link(`mailto:${details.email}`, details.email)) +
    row('Phone number', link(`tel:${details.phone.replace(/[^0-9+]/g, '')}`, details.phone)) +
    '</table></td></tr>' +
    '<tr><td style="padding:20px 28px 0">' +
    '<p style="margin:0 0 8px;font-size:14px;color:#6b7280">Message</p>' +
    `<div style="padding:14px 16px;background:#fff5ee;border:1px solid #fbcdac;border-radius:8px;font-size:15px;line-height:1.6;color:#111827">${htmlText(details.message).replace(/\r\n|\r|\n/g, '<br>\n')}</div>` +
    '</td></tr>' +
    '<tr><td style="padding:20px 28px 24px;font-size:13px;line-height:1.6;color:#6b7280">' +
    `Reply to this email to answer ${htmlText(details.name)} directly.<br>` +
    `Received: ${htmlText(received)}${page ? `<br>Page: ${link(page, page)}` : ''}` +
    '</td></tr>' +
    '</table></td></tr></table></body></html>'
  )
}

async function readBody(req) {
  if (Number(req.headers['content-length']) > maxBytes) throw new RangeError()
  if (req.body !== undefined) {
    const body = typeof req.body === 'string' || Buffer.isBuffer(req.body) ? req.body : JSON.stringify(req.body)
    if (Buffer.byteLength(body) > maxBytes) throw new RangeError()
    return JSON.parse(body)
  }
  const chunks = []
  let length = 0
  for await (const chunk of req) {
    length += chunk.length
    if (length > maxBytes) throw new RangeError()
    chunks.push(chunk)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

export async function handleDemoRequest(req, res, settings) {
  function respond(status, body) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
    res.end(JSON.stringify(body))
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return respond(405, { error: 'Submit the enquiry using the demo form.' })
  }
  if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return respond(415, { error: 'Send the enquiry as JSON.' })
  }

  let input
  try {
    input = await readBody(req)
  } catch (error) {
    return respond(error instanceof RangeError ? 413 : 400, { error: 'Invalid enquiry. Check the fields and try again.' })
  }
  const result = validateDemoRequest(input)
  if (result.error) return respond(422, result)
  // Hidden form field that people never see; bots that fill it are told it worked.
  if (typeof input.website === 'string' && input.website.trim()) return respond(200, { sent: true })

  const user = settings.DEMO_SMTP_USER
  const pass = settings.DEMO_SMTP_PASSWORD
  const port = Number(settings.DEMO_SMTP_PORT || (user ? 465 : 25))
  if (Boolean(user) !== Boolean(pass)) {
    console.error('Incomplete demo SMTP login configuration')
    return respond(503, { error: 'Email delivery is unavailable right now.' })
  }
  // Vercel blocks outgoing port 25, and mail.avyukta.in accepts mail on 465 and
  // 587 only after a mailbox login, so on Vercel a login is required.
  if (process.env.VERCEL && port === 25) {
    console.error('Demo enquiry not sent: Vercel blocks port 25. Set DEMO_SMTP_USER, DEMO_SMTP_PASSWORD and DEMO_SMTP_PORT=465 in the Vercel project settings.')
    return respond(503, { error: 'Email delivery is unavailable right now.' })
  }
  // With a login, send from that mailbox: mail servers often refuse other senders.
  const sender = user?.includes('@') ? user : defaultSender
  const relay = nodemailer.createTransport({
    host: settings.DEMO_SMTP_HOST || 'mail.avyukta.in',
    port,
    secure: port === 465,
    requireTLS: Boolean(user) && port !== 465,
    auth: user ? { user, pass } : undefined,
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 60000,
  })
  const details = result.details
  const received = receivedTime()
  const referer = String(req.headers.referer ?? '')
  const page = /^https?:\/\/\S{1,300}$/.test(referer) ? referer : ''
  const text = [
    'New demo request from the 911 Command Center page.',
    '',
    ...demoFields.filter(({ name }) => name !== 'message').map(({ name, label }) => `${label}: ${details[name]}`),
    '',
    'Message:',
    details.message,
    '',
    `Reply to this email to answer ${details.name} directly.`,
    `Received: ${received}`,
    ...(page ? [`Page: ${page}`] : []),
  ].join('\n')
  const logoImage = readLogo()
  try {
    const receipt = await relay.sendMail({
      from: { name: 'AvyuktaLEADS', address: sender },
      replyTo: { name: result.details.name, address: result.details.email },
      to: demoMailbox,
      subject: `911 Command Center demo request: ${result.details.name}`,
      textEncoding: 'base64',
      text,
      html: emailHtml(details, received, page, Boolean(logoImage)),
      // The logo travels inside the message, so it shows without loading remote images.
      attachments: logoImage
        ? [{ filename: 'avyukta-logo.png', content: logoImage, contentType: 'image/png', cid: logoCid, contentDisposition: 'inline' }]
        : [],
    })
    console.info('Demo enquiry accepted by SMTP', receipt.messageId, receipt.response)
  } catch (error) {
    console.error('Demo enquiry SMTP failure', error.code, error.command ?? '', error.response ?? '')
    return respond(502, { error: 'We could not send your request just now. Your details are still in the form.' })
  }
  return respond(200, { sent: true })
}

export default function demoRequest(req, res) {
  return handleDemoRequest(req, res, process.env)
}
