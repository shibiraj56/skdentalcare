import { afterEach, describe, expect, it } from 'vitest'
import handler from '../api/appointment'

const originalEnabled = process.env.APPOINTMENT_EMAIL_ENABLED

afterEach(() => {
  process.env.APPOINTMENT_EMAIL_ENABLED = originalEnabled
})

function responseRecorder() {
  const result: { code?: number; body?: unknown } = {}
  const response = {
    setHeader: () => response,
    status: (code: number) => {
      result.code = code
      return response
    },
    json: (body: unknown) => {
      result.body = body
    },
  }
  return { result, response }
}

const validBody = {
  fullName: 'Synthetic Test Patient',
  mobileNumber: '+91 98765 43210',
  preferredDate: '2099-01-02',
  preferredTime: 'morning',
  consultationCategory: 'general-enquiry',
  whatsappConsent: false,
}

describe('appointment API guardrails', () => {
  it('returns a clearly marked simulated response while email is disabled', async () => {
    process.env.APPOINTMENT_EMAIL_ENABLED = 'false'
    const recorder = responseRecorder()
    await handler(
      { method: 'POST', headers: { 'content-type': 'application/json' }, body: validBody },
      recorder.response,
    )
    expect(recorder.result.code).toBe(200)
    expect(recorder.result.body).toMatchObject({ ok: true, demo: true })
  })

  it('rejects unexpected fields before processing', async () => {
    process.env.APPOINTMENT_EMAIL_ENABLED = 'false'
    const recorder = responseRecorder()
    await handler(
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: { ...validBody, email: 'attacker@example.com' },
      },
      recorder.response,
    )
    expect(recorder.result.code).toBe(400)
    expect(recorder.result.body).toMatchObject({ code: 'unexpected_fields' })
  })

  it('rejects invalid mobile numbers and past appointment dates server-side', async () => {
    process.env.APPOINTMENT_EMAIL_ENABLED = 'false'
    const recorder = responseRecorder()
    await handler(
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: { ...validBody, mobileNumber: '12345', preferredDate: '2000-01-01' },
      },
      recorder.response,
    )
    expect(recorder.result.code).toBe(400)
    expect(recorder.result.body).toMatchObject({ code: 'invalid_request' })
  })

  it('rejects non-POST requests', async () => {
    const recorder = responseRecorder()
    await handler({ method: 'GET', headers: {} }, recorder.response)
    expect(recorder.result.code).toBe(405)
  })
})
