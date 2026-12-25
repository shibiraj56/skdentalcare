import { describe, expect, it } from 'vitest'
import { clinic } from '@/config/clinic'
import { siteConfig } from '@/config/site'
import {
  buildWhatsAppUrl,
  getWhatsAppRecipient,
  isValidWhatsAppRecipient,
  normalizeInternationalPhoneNumber,
} from '@/lib/whatsapp'

const values = {
  fullName: 'Asha & Ravi',
  mobileNumber: '+91 98765 43210',
  preferredDate: '2099-01-10',
  preferredTime: 'morning' as const,
  consultationCategory: 'general-enquiry' as const,
}

describe('WhatsApp integration safeguards', () => {
  it('normalizes only explicit international numbers', () => {
    expect(normalizeInternationalPhoneNumber('+91 94895 40402')).toBe('919489540402')
    expect(normalizeInternationalPhoneNumber('9489540402')).toBeNull()
    expect(isValidWhatsAppRecipient('+919489540402')).toBe(true)
  })

  it('fails closed when no approved recipient exists', () => {
    expect(getWhatsAppRecipient(clinic, siteConfig)).toBeNull()
    expect(buildWhatsAppUrl(values, clinic, siteConfig)).toBeNull()
  })

  it('builds an encoded URL only for an explicitly approved demo number', () => {
    const demoClinic = {
      ...clinic,
      whatsapp: {
        ...clinic.whatsapp,
        approvedDemoNumber: '+919876543210',
        approvedDemoNumberLabel: 'SR Code Labs approved demo',
      },
    }
    const url = buildWhatsAppUrl(values, demoClinic, siteConfig)
    expect(url).toContain('https://wa.me/919876543210?text=')
    expect(url).toContain('Hello%2C%20I%20would%20like%20to%20contact%20SK%20Dental%20Care')
    expect(url).not.toContain('+919876543210')
  })
})
