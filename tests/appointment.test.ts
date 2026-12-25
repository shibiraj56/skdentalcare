import { describe, expect, it } from 'vitest'
import { appointmentSchema, buildAppointmentMessage } from '@/lib/appointment'

const validValues = {
  fullName: 'Synthetic Test Patient',
  mobileNumber: '+91 98765 43210',
  preferredDate: '2099-01-10',
  preferredTime: 'morning' as const,
  consultationCategory: 'general-enquiry' as const,
}

describe('appointment enquiry validation', () => {
  it('accepts a valid synthetic enquiry', () => {
    expect(appointmentSchema.safeParse(validValues).success).toBe(true)
  })

  it('rejects invalid Indian mobile numbers', () => {
    expect(appointmentSchema.safeParse({ ...validValues, mobileNumber: '12345' }).success).toBe(
      false,
    )
  })

  it('rejects dates before today', () => {
    expect(
      appointmentSchema.safeParse({ ...validValues, preferredDate: '2000-01-01' }).success,
    ).toBe(false)
  })

  it('creates a preview message without a WhatsApp URL or delivery claim', () => {
    const message = buildAppointmentMessage(validValues)
    expect(message).toContain('Synthetic Test Patient')
    expect(message).toContain('Please confirm the available appointment slot.')
    expect(message).not.toContain('wa.me')
  })
})
