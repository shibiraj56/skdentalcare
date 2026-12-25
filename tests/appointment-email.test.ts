import { describe, expect, it } from 'vitest'
import { buildAppointmentEmail, escapeHtml, normalizeIndianMobile } from '@/lib/appointment-email'

const values = {
  fullName: '<Synthetic Patient>',
  mobileNumber: '+91 98765 43210',
  preferredDate: '2099-01-02',
  preferredTime: 'morning' as const,
  consultationCategory: 'general-enquiry' as const,
  whatsappConsent: true,
}

describe('appointment email safety', () => {
  it('normalizes accepted Indian mobile formats', () => {
    expect(normalizeIndianMobile('09876543210')).toBe('+919876543210')
    expect(normalizeIndianMobile('+91 98765 43210')).toBe('+919876543210')
  })

  it('escapes user-controlled HTML content and includes optional WhatsApp only with consent', () => {
    const email = buildAppointmentEmail({
      values,
      reference: 'SK-TEST-1234',
      submittedAt: '2 Jan 2099, 10:00',
      directionsUrl: 'https://maps.app.goo.gl/example',
    })
    expect(escapeHtml(values.fullName)).toContain('&lt;')
    expect(email.html).not.toContain('<Synthetic Patient>')
    expect(email.html).toContain('Contact Patient on WhatsApp')
    expect(email.text).toContain('SK-TEST-1234')
  })
})
