import nodemailer from 'nodemailer'
import { demoFields, validateDemoRequest } from '../src/data/demoRequest.js'

const demoMailbox = 'pankaj.t@avyukta.in' // receives every demo request
const defaultSender = 'leads@avyukta.in'
const maxBytes = 24 * 1024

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
  try {
    const receipt = await relay.sendMail({
      from: { name: 'AvyuktaLEADS', address: sender },
      replyTo: { name: result.details.name, address: result.details.email },
      to: demoMailbox,
      subject: `911 Command Center demo request: ${result.details.name}`,
      textEncoding: 'base64',
      text: demoFields.map(({ name, label }) => `${label}: ${result.details[name]}`).join('\n\n'),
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
