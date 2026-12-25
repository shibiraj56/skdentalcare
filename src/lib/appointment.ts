import { z } from 'zod'

export const appointmentSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  mobileNumber: z
    .string()
    .trim()
    .regex(/^(?:(?:\+91|0)[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/, 'Enter a valid Indian mobile number.'),
  preferredDate: z
    .string()
    .refine((value) => value.length > 0, 'Please choose a preferred date.')
    .refine((value) => value >= getIndiaDateString(), 'Please choose today or a future date.'),
  preferredTime: z.enum(['morning', 'afternoon', 'evening'], {
    message: 'Please choose a preferred time.',
  }),
  consultationCategory: z.enum(['general-enquiry', 'existing-patient', 'treatment-question'], {
    message: 'Please choose a consultation category.',
  }),
})

export const appointmentRequestSchema = appointmentSchema.extend({
  whatsappConsent: z.boolean(),
})

export const appointmentFormSchema = appointmentRequestSchema.extend({
  privacyAcknowledgement: z.boolean().refine((value) => value, {
    message: 'Please acknowledge the appointment enquiry notice.',
  }),
})

export function getIndiaDateString(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(date)
}

export type AppointmentFormValues = z.infer<typeof appointmentSchema>
export type AppointmentRequestValues = z.infer<typeof appointmentRequestSchema>
export type AppointmentFormState = z.infer<typeof appointmentFormSchema>

export const consultationCategories = [
  { value: 'general-enquiry', label: 'General enquiry' },
  { value: 'existing-patient', label: 'Existing patient enquiry' },
  { value: 'treatment-question', label: 'Question about available care' },
] as const

export const preferredTimes = [
  { value: 'morning', label: 'Morning' },
  { value: 'afternoon', label: 'Afternoon' },
  { value: 'evening', label: 'Evening' },
] as const

export function buildAppointmentMessage(values: AppointmentFormValues) {
  const category =
    consultationCategories.find((item) => item.value === values.consultationCategory)?.label ??
    values.consultationCategory
  const time =
    preferredTimes.find((item) => item.value === values.preferredTime)?.label ??
    values.preferredTime
  return [
    `Hello SK Dental Care,`,
    '',
    `I would like to request a dental appointment.`,
    '',
    `Patient Name: ${values.fullName}`,
    `Mobile Number: ${values.mobileNumber}`,
    `Preferred Date: ${formatIndianDate(values.preferredDate)}`,
    `Preferred Time: ${time}`,
    `Consultation: ${category}`,
    '',
    `Please confirm the available appointment slot.`,
    '',
    `Thank you.`,
    '',
    `Source: SK Dental Care Website`,
  ].join('\n')
}

export function formatIndianDate(value: string) {
  const [year, month, day] = value.split('-')
  return year && month && day ? `${day}-${month}-${year}` : value
}
