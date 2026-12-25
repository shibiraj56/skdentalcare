import {
  consultationCategories,
  formatIndianDate,
  preferredTimes,
  type AppointmentRequestValues,
} from '@/lib/appointment'

export const APPOINTMENT_SUBJECT = 'New Appointment Enquiry | SK Dental Care'

export function normalizeIndianMobile(value: string) {
  const digits = value.replace(/\D/g, '')
  if (value.trim().startsWith('+91')) return `+91${digits.slice(-10)}`
  if (digits.length === 11 && digits.startsWith('0')) return `+91${digits.slice(1)}`
  return `+91${digits.slice(-10)}`
}

export function createEnquiryReference(now = new Date()) {
  const stamp = now.toISOString().replace(/\D/g, '').slice(0, 14)
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `SK-${stamp}-${suffix}`
}

export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }
    return entities[character]
  })
}

export function buildAppointmentEmail({
  values,
  reference,
  submittedAt,
  directionsUrl,
}: {
  values: AppointmentRequestValues
  reference: string
  submittedAt: string
  directionsUrl: string
}) {
  const category =
    consultationCategories.find((item) => item.value === values.consultationCategory)?.label ??
    values.consultationCategory
  const time =
    preferredTimes.find((item) => item.value === values.preferredTime)?.label ??
    values.preferredTime
  const name = escapeHtml(values.fullName)
  const mobile = escapeHtml(normalizeIndianMobile(values.mobileNumber))
  const date = escapeHtml(formatIndianDate(values.preferredDate))
  const safeTime = escapeHtml(time)
  const safeCategory = escapeHtml(category)
  const safeReference = escapeHtml(reference)
  const safeSubmittedAt = escapeHtml(submittedAt)
  const safeDirectionsUrl = escapeHtml(directionsUrl)
  const callLink = `tel:${mobile.replace(/\D/g, '')}`
  const whatsappLink = `https://wa.me/${mobile.replace(/\D/g, '')}?text=${encodeURIComponent('Hello, I am contacting you about my SK Dental Care appointment enquiry.')}`
  const whatsappBlock = values.whatsappConsent
    ? `<p><a href="${whatsappLink}">Contact Patient on WhatsApp</a> · Patient explicitly agreed to WhatsApp follow-up.</p>`
    : ''
  const html = `<!doctype html><html><body style="margin:0;background:#f8f6ef;color:#172923;font-family:Arial,sans-serif"><div style="max-width:640px;margin:24px auto;background:#fff;padding:32px;border:1px solid #dde9df;border-radius:20px"><p style="color:#b89b63;font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-size:12px">SK Dental Care</p><h1 style="color:#103d35;font-size:28px">New Appointment Enquiry</h1><p>A visitor has submitted an appointment enquiry through your website.</p><div style="background:#eef4ef;border-radius:14px;padding:20px"><h2 style="font-size:16px;color:#103d35">Patient details</h2><p><strong>Full name:</strong> ${name}</p><p><strong>Mobile number:</strong> ${mobile}</p><p><strong>Preferred date:</strong> ${date}</p><p><strong>Preferred time:</strong> ${safeTime}</p><p><strong>Consultation category:</strong> ${safeCategory}</p><p><strong>Enquiry reference:</strong> ${safeReference}</p><p><strong>Submitted:</strong> ${safeSubmittedAt} IST</p></div><p style="margin-top:24px"><a href="${callLink}" style="display:inline-block;background:#103d35;color:#fff;padding:12px 16px;border-radius:999px;text-decoration:none">Call Patient</a> <a href="${safeDirectionsUrl}" style="display:inline-block;border:1px solid #103d35;color:#103d35;padding:11px 16px;border-radius:999px;text-decoration:none">Clinic directions</a></p>${whatsappBlock}<p style="font-size:13px;color:#60736e;margin-top:24px">This is an appointment enquiry, not a confirmed appointment. Please contact the visitor to confirm availability.</p><hr style="border:0;border-top:1px solid #dde9df;margin:24px 0"><p style="font-size:12px;color:#60736e">SK Dental Care — Website Enquiry System<br>Developed by SR Code Labs.</p></div></body></html>`
  const text = [
    'SK Dental Care',
    'New Appointment Enquiry',
    '',
    'A visitor has submitted an appointment enquiry through your website.',
    '',
    'Patient details:',
    `Full name: ${values.fullName}`,
    `Mobile number: ${normalizeIndianMobile(values.mobileNumber)}`,
    `Preferred date: ${formatIndianDate(values.preferredDate)}`,
    `Preferred time: ${time}`,
    `Consultation category: ${category}`,
    `Enquiry reference: ${reference}`,
    `Submitted: ${submittedAt} IST`,
    '',
    `Call Patient: ${callLink}`,
    `Clinic directions: ${directionsUrl}`,
    ...(values.whatsappConsent ? [`Contact Patient on WhatsApp: ${whatsappLink}`] : []),
    '',
    'This is an appointment enquiry, not a confirmed appointment. Please contact the visitor to confirm availability.',
    '',
    'SK Dental Care — Website Enquiry System',
    'Developed by SR Code Labs.',
  ].join('\n')
  return { html, text }
}
