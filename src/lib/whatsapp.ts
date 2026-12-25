import type { ClinicConfig } from '@/config/clinic'
import type { AppointmentFormValues } from '@/lib/appointment'
import type { SiteConfig } from '@/config/site'

export function normalizeInternationalPhoneNumber(value: string | null | undefined) {
  if (!value) return null
  const digits = value.replace(/[^0-9]/g, '')
  return value.trim().startsWith('+') && digits.length >= 8 && digits.length <= 15 ? digits : null
}

export function isValidWhatsAppRecipient(value: string | null | undefined) {
  return normalizeInternationalPhoneNumber(value) !== null
}

export function getWhatsAppRecipient(clinic: ClinicConfig, site: SiteConfig) {
  if (site.mode === 'demo') {
    return clinic.whatsapp.approvedDemoNumber && clinic.whatsapp.approvedDemoNumberLabel
      ? {
          number: clinic.whatsapp.approvedDemoNumber,
          label: clinic.whatsapp.approvedDemoNumberLabel,
        }
      : null
  }
  if (
    !site.clientApproval ||
    !site.privacyNoticeApproved ||
    !clinic.whatsapp.enabled ||
    !clinic.whatsapp.officialNumberVerified
  )
    return null
  return clinic.whatsapp.officialNumber
    ? { number: clinic.whatsapp.officialNumber, label: 'Official clinic WhatsApp' }
    : null
}

export function buildWhatsAppUrl(
  _values: AppointmentFormValues,
  clinic: ClinicConfig,
  site: SiteConfig,
) {
  const recipient = getWhatsAppRecipient(clinic, site)
  const number = normalizeInternationalPhoneNumber(recipient?.number)
  if (!number) return null
  return `https://wa.me/${number}?text=${encodeURIComponent('Hello, I would like to contact SK Dental Care about an appointment enquiry.')}`
}
