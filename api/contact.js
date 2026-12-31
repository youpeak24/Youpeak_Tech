/**
 * Vercel serverless function: POST /api/contact
 *
 * Validates a website enquiry and emails it to the team through Resend (https://resend.com).
 * The visitor's address is set as Reply-To, so replying to the notification answers them.
 *
 * Environment variables (server only):
 *   RESEND_API_KEY      required
 *   CONTACT_TO_EMAIL    optional, one address or a comma-separated list
 *   CONTACT_FROM_EMAIL  optional, must be on a domain verified in Resend (or onboarding@resend.dev)
 *
 * Request body:  JSON { name, email, phone, company?, service, details }
 * Response:      200 { ok: true }, or a 4xx/5xx status with { error, fields? }
 */
import { cleanContact, validateContact, HONEYPOT_FIELD } from '../src/shared/contact.js'
import { buildEnquiryEmail } from './_contactEmail.js'

export const config = { maxDuration: 15 }

const RESEND_URL = 'https://api.resend.com/emails'
const SEND_TIMEOUT_MS = 10000
const DEFAULT_TO = 'info@youpeaktech.com'
const DEFAULT_FROM = 'Youpeak Tech Website <onboarding@resend.dev>'

const SEND_FAILED = `Your enquiry could not be sent. Please try again, or email us at ${DEFAULT_TO}.`

// Best-effort per-instance rate limit. Serverless instances do not share memory, so this only
// slows down trivial abuse; use the Vercel Firewall for a strict limit.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map()

function rateLimited(ip) {
  const now = Date.now()
  for (const [key, list] of hits) {
    const fresh = list.filter((t) => now - t < WINDOW_MS)
    if (fresh.length) hits.set(key, fresh)
    else hits.delete(key)
  }
  const list = hits.get(ip) ?? []
  if (list.length >= MAX_PER_WINDOW) return true
  list.push(now)
  hits.set(ip, list)
  return false
}

/** Reads an environment variable, tolerating stray spaces or wrapping quotes pasted into a dashboard. */
const env = (name) => (process.env[name] ?? '').trim().replace(/^(["'])(.*)\1$/, '$2').trim()

/** Returns the request body as an object, or null if it is missing or not valid JSON. */
function readBody(req) {
  try {
    // On Vercel, reading req.body throws when the JSON is malformed.
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body
    return body && typeof body === 'object' && !Array.isArray(body) ? body : null
  } catch {
    return null
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  // Requiring JSON also stops other websites from posting here with a plain HTML form.
  if (!String(req.headers?.['content-type'] ?? '').toLowerCase().startsWith('application/json')) {
    return res.status(415).json({ error: 'Please send the enquiry as JSON.' })
  }

  const body = readBody(req)
  if (!body) return res.status(400).json({ error: 'The enquiry could not be read. Please try again.' })

  // Tell bots it worked so they do not adapt, but send nothing.
  if (body[HONEYPOT_FIELD]) {
    console.warn('[contact] Dropped a submission that filled the honeypot field.')
    return res.status(200).json({ ok: true })
  }

  const data = cleanContact(body)
  const fields = validateContact(data)
  if (Object.keys(fields).length) {
    return res.status(400).json({ error: 'Please check the highlighted fields.', fields })
  }

  const apiKey = env('RESEND_API_KEY')
  if (!apiKey) {
    console.error('[contact] RESEND_API_KEY is not set, so the enquiry was not sent.')
    return res.status(503).json({ error: SEND_FAILED })
  }

  const ip = String(req.headers?.['x-real-ip'] ?? req.headers?.['x-forwarded-for'] ?? '').split(',')[0].trim() || req.socket?.remoteAddress || 'unknown'
  if (rateLimited(ip)) {
    res.setHeader('Retry-After', String(WINDOW_MS / 1000))
    return res.status(429).json({ error: 'You have sent several enquiries already. Please wait a few minutes before trying again.' })
  }

  const to = (env('CONTACT_TO_EMAIL') || DEFAULT_TO).split(',').map((address) => address.trim()).filter(Boolean)
  const from = env('CONTACT_FROM_EMAIL') || DEFAULT_FROM

  try {
    const upstream = await fetch(RESEND_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json', 'User-Agent': 'website-contact-form/1.0' },
      body: JSON.stringify({ from, to, reply_to: data.email, ...buildEnquiryEmail(data) }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    })

    if (!upstream.ok) {
      // The reason (bad key, unverified domain, quota) goes to the server log only, never to the visitor.
      const detail = await upstream.text().catch(() => '')
      console.error(`[contact] Resend rejected the email (${upstream.status}): ${detail.slice(0, 500)}`)
      return res.status(502).json({ error: SEND_FAILED })
    }
  } catch (err) {
    console.error('[contact] Could not reach Resend:', err?.message ?? err)
    return res.status(502).json({ error: SEND_FAILED })
  }

  return res.status(200).json({ ok: true })
}
