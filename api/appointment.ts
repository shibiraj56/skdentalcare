import { Resend } from 'resend'
import { appointmentRequestSchema, type AppointmentRequestValues } from '../src/lib/appointment'
import {
  buildAppointmentEmail,
  createEnquiryReference,
  normalizeIndianMobile,
  APPOINTMENT_SUBJECT,
} from '../src/lib/appointment-email'

type VercelRequest = {
  method?: string
  headers: Record<string, string | string[] | undefined>
  body?: unknown
}
type VercelResponse = {
  status: (code: number) => VercelResponse
  json: (body: unknown) => void
  setHeader: (name: string, value: string) => VercelResponse
}

const MAX_BODY_BYTES = 10_000
const allowedFields = new Set([
  'fullName',
  'mobileNumber',
  'preferredDate',
  'preferredTime',
  'consultationCategory',
  'whatsappConsent',
])

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') return res.status(405).json({ ok: false, code: 'method_not_allowed' })
  const contentType = String(req.headers['content-type'] ?? '')
  if (!contentType.toLowerCase().includes('application/json'))
    return res.status(415).json({ ok: false, code: 'unsupported_media_type' })
  const rawBody = JSON.stringify(req.body ?? {})
  if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES)
    return res.status(413).json({ ok: false, code: 'request_too_large' })
  const body =
    req.body && typeof req.body === 'object' && !Array.isArray(req.body)
      ? (req.body as Record<string, unknown>)
      : null
  if (!body || Object.keys(body).some((key) => !allowedFields.has(key)))
    return res.status(400).json({ ok: false, code: 'unexpected_fields' })
  const parsed = appointmentRequestSchema.safeParse(body)
  if (!parsed.success) return res.status(400).json({ ok: false, code: 'invalid_request' })
  const values: AppointmentRequestValues = {
    ...parsed.data,
    mobileNumber: normalizeIndianMobile(parsed.data.mobileNumber),
  }
  const allowedOrigins = (process.env.APPOINTMENT_ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
  const origin = String(req.headers.origin ?? '')
  if (
    process.env.APPOINTMENT_EMAIL_ENABLED === 'true' &&
    (!origin || !allowedOrigins.includes(origin))
  )
    return res.status(403).json({ ok: false, code: 'origin_not_allowed' })
  if (process.env.APPOINTMENT_EMAIL_ENABLED !== 'true')
    return res.status(200).json({ ok: true, demo: true, reference: createEnquiryReference() })
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.APPOINTMENT_EMAIL_FROM
  const to = process.env.APPOINTMENT_EMAIL_TO
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY
  if (!apiKey || !from || !to || !turnstileSecret)
    return res.status(503).json({ ok: false, code: 'email_not_configured' })
  const token = String(req.headers['x-turnstile-token'] ?? '')
  if (!token || !(await verifyTurnstile(token, turnstileSecret)))
    return res.status(403).json({ ok: false, code: 'captcha_failed' })
  const requestKey = String(req.headers['idempotency-key'] ?? '')
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, 80)
  const reference = requestKey || createEnquiryReference()
  const submittedAt = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date())
  const email = buildAppointmentEmail({
    values,
    reference,
    submittedAt,
    directionsUrl: 'https://maps.app.goo.gl/EnytmhA37KW9bnJ19',
  })
  try {
    const resend = new Resend(apiKey)
    const result = await resend.emails.send({
      from,
      to,
      subject: APPOINTMENT_SUBJECT,
      html: email.html,
      text: email.text,
      headers: { 'Idempotency-Key': reference },
    })
    if (result.error) return res.status(502).json({ ok: false, code: 'provider_rejected' })
    return res.status(200).json({ ok: true, demo: false, reference })
  } catch {
    return res.status(502).json({ ok: false, code: 'provider_unavailable' })
  }
}

async function verifyTurnstile(token: string, secret: string) {
  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
    })
    const result = (await response.json()) as { success?: boolean }
    return result.success === true
  } catch {
    return false
  }
}
