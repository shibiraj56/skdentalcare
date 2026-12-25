import { describe, expect, it } from 'vitest'
import { clinic } from '@/config/clinic'

describe('clinic foundation configuration', () => {
  it('keeps WhatsApp disabled until the number is verified', () => {
    expect(clinic.contact.whatsapp).toBeNull()
    expect(clinic.contentStatus.whatsapp).toBe('pending')
  })

  it('contains the resolved public Maps coordinates', () => {
    expect(clinic.location.latitude).toBe(11.2074936)
    expect(clinic.location.longitude).toBe(77.3593772)
  })
})
