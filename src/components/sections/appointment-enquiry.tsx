/* eslint-disable react-hooks/refs */
import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  LoaderCircle,
  LockKeyhole,
  MessageCircle,
  Send,
  XCircle,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { FormField } from '@/components/ui/form-field'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Container, Section } from '@/components/shared/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { clinic } from '@/config/clinic'
import { siteConfig } from '@/config/site'
import {
  appointmentFormSchema,
  consultationCategories,
  getIndiaDateString,
  preferredTimes,
  type AppointmentFormState,
  type AppointmentRequestValues,
} from '@/lib/appointment'
import { buildWhatsAppUrl, getWhatsAppRecipient } from '@/lib/whatsapp'

type SubmissionState = {
  status: 'idle' | 'sending' | 'success' | 'error'
  reference?: string
  message?: string
}

export function AppointmentEnquiry() {
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' })
  const [whatsappConsent, setWhatsappConsent] = useState(false)
  const [sentValues, setSentValues] = useState<AppointmentRequestValues | null>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const requestKeyRef = useRef<string | null>(null)
  const form = useForm<AppointmentFormState>({
    resolver: zodResolver(appointmentFormSchema),
    defaultValues: {
      fullName: '',
      mobileNumber: '',
      preferredDate: '',
      preferredTime: undefined,
      consultationCategory: undefined,
      whatsappConsent: false,
      privacyAcknowledgement: false,
    },
    mode: 'onBlur',
  })
  const today = getIndiaDateString()
  const recipient = getWhatsAppRecipient(clinic, siteConfig)
  const whatsappUrl = sentValues ? buildWhatsAppUrl(sentValues, clinic, siteConfig) : null

  const onSubmit = async (values: AppointmentFormState) => {
    if (submission.status === 'sending') return
    setSubmission({ status: 'sending' })
    requestKeyRef.current ??= crypto.randomUUID()
    const request: AppointmentRequestValues = {
      fullName: values.fullName,
      mobileNumber: values.mobileNumber,
      preferredDate: values.preferredDate,
      preferredTime: values.preferredTime,
      consultationCategory: values.consultationCategory,
      whatsappConsent: values.whatsappConsent,
    }
    try {
      const result =
        siteConfig.mode === 'demo'
          ? await simulateDemoSubmission()
          : await submitAppointment(request, requestKeyRef.current)
      setSentValues(request)
      setSubmission({
        status: 'success',
        reference: result.reference,
        message: result.demo
          ? 'This private demo simulated the submission. No email was sent.'
          : undefined,
      })
      form.reset()
      setWhatsappConsent(false)
      requestKeyRef.current = null
      window.setTimeout(() => statusRef.current?.focus(), 0)
    } catch {
      setSubmission({
        status: 'error',
        message:
          "We couldn't submit your enquiry. Please try again or contact the clinic directly.",
      })
      window.setTimeout(() => statusRef.current?.focus(), 0)
    }
  }

  return (
    <Section id="appointment" className="bg-card">
      <Container>
        <div className="grid min-w-0 gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Plan your visit"
              title="Take the first step towards your smile."
              body="Share a few practical details and the clinic can respond to your appointment enquiry. Your appointment is subject to clinic confirmation."
            />
            <div className="mt-8 flex flex-wrap gap-2">
              <Badge>
                <LockKeyhole size={13} className="mr-2" /> Privacy-aware enquiry
              </Badge>
              <Badge>
                <Send size={13} className="mr-2" /> Email submission prepared
              </Badge>
            </div>
          </div>
          <div className="rounded-[var(--radius-card)] border border-border bg-background p-5 shadow-[var(--shadow-soft)] sm:p-8">
            <div className="mb-7 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Request an appointment
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Private demo · email delivery is disabled
                </p>
              </div>
              <CalendarDays className="text-primary" size={24} aria-hidden="true" />
            </div>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              noValidate
              className="grid gap-5 sm:grid-cols-2"
            >
              <FormField
                label="Full name"
                htmlFor="fullName"
                error={form.formState.errors.fullName?.message}
              >
                <Input
                  id="fullName"
                  autoComplete="name"
                  placeholder="Your name"
                  aria-invalid={Boolean(form.formState.errors.fullName)}
                  {...form.register('fullName')}
                />
              </FormField>
              <FormField
                label="Mobile number"
                htmlFor="mobileNumber"
                hint="Indian mobile number"
                error={form.formState.errors.mobileNumber?.message}
              >
                <Input
                  id="mobileNumber"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  aria-invalid={Boolean(form.formState.errors.mobileNumber)}
                  {...form.register('mobileNumber')}
                />
              </FormField>
              <FormField
                label="Preferred date"
                htmlFor="preferredDate"
                error={form.formState.errors.preferredDate?.message}
              >
                <Input
                  id="preferredDate"
                  type="date"
                  min={today}
                  aria-invalid={Boolean(form.formState.errors.preferredDate)}
                  {...form.register('preferredDate')}
                />
              </FormField>
              <FormField
                label="Preferred time"
                htmlFor="preferredTime"
                error={form.formState.errors.preferredTime?.message}
              >
                <Select
                  id="preferredTime"
                  defaultValue=""
                  aria-invalid={Boolean(form.formState.errors.preferredTime)}
                  {...form.register('preferredTime')}
                >
                  <option value="" disabled>
                    Select a time
                  </option>
                  {preferredTimes.map((time) => (
                    <option key={time.value} value={time.value}>
                      {time.label}
                    </option>
                  ))}
                </Select>
              </FormField>
              <div className="sm:col-span-2">
                <FormField
                  label="Consultation category"
                  htmlFor="consultationCategory"
                  error={form.formState.errors.consultationCategory?.message}
                >
                  <Select
                    id="consultationCategory"
                    defaultValue=""
                    aria-invalid={Boolean(form.formState.errors.consultationCategory)}
                    {...form.register('consultationCategory')}
                  >
                    <option value="" disabled>
                      Choose a category
                    </option>
                    {consultationCategories.map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </Select>
                </FormField>
              </div>
              <label className="flex items-start gap-3 text-sm leading-6 text-foreground sm:col-span-2">
                <input
                  type="checkbox"
                  className="mt-1 size-4 accent-[var(--color-brand-deep-teal)]"
                  {...form.register('privacyAcknowledgement')}
                />{' '}
                <span>
                  Your details will be shared with the clinic to respond to your appointment
                  enquiry. Your appointment is subject to clinic confirmation.
                  <span className="mt-1 block text-xs text-error">
                    {form.formState.errors.privacyAcknowledgement?.message}
                  </span>
                </span>
              </label>
              <label className="flex items-start gap-3 text-sm leading-6 text-muted-foreground sm:col-span-2">
                <input
                  type="checkbox"
                  className="mt-1 size-4 accent-[var(--color-brand-deep-teal)]"
                  checked={whatsappConsent}
                  onChange={(event) => {
                    setWhatsappConsent(event.target.checked)
                    form.setValue('whatsappConsent', event.target.checked)
                  }}
                />{' '}
                <span>
                  Allow the clinic to contact me on WhatsApp about this enquiry if that option is
                  approved.
                </span>
              </label>
              <div className="sm:col-span-2">
                <Button
                  type="submit"
                  className="w-full sm:w-auto"
                  disabled={submission.status === 'sending'}
                >
                  {submission.status === 'sending' ? (
                    <>
                      <LoaderCircle className="animate-spin" size={16} /> Sending your enquiry...
                    </>
                  ) : (
                    <>
                      Request Appointment <ArrowUpRight size={16} />
                    </>
                  )}
                </Button>
              </div>
            </form>
            <div ref={statusRef} tabIndex={-1} className="mt-6 outline-none" aria-live="polite">
              {submission.status === 'success' ? (
                <div className="rounded-xl border border-primary/20 bg-secondary p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-primary" size={19} />
                    <div>
                      <p className="font-semibold text-foreground">
                        Appointment enquiry submitted!
                      </p>
                      <p className="mt-1 text-sm leading-6 text-secondary-foreground">
                        {submission.message ??
                          "Your request has been submitted to the clinic's email service. The clinic will need to confirm your appointment availability."}
                      </p>
                      <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-primary">
                        Reference: {submission.reference}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={!whatsappUrl}
                      title={
                        recipient
                          ? `Contact option: ${recipient.label}`
                          : 'WhatsApp remains disabled until an approved clinic number is configured'
                      }
                      onClick={() => {
                        if (whatsappUrl) window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
                      }}
                    >
                      <MessageCircle size={15} /> Contact on WhatsApp
                    </Button>
                  </div>
                  <p className="mt-4 text-xs leading-5 text-muted-foreground">
                    WhatsApp is optional and disabled in this private demo. No automatic WhatsApp
                    message was sent.
                  </p>
                </div>
              ) : null}
              {submission.status === 'error' ? (
                <div className="flex items-start gap-3 rounded-xl border border-error/30 bg-error/5 p-5 text-sm leading-6 text-error">
                  <XCircle size={19} className="mt-0.5 shrink-0" />
                  <p>{submission.message}</p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}

async function simulateDemoSubmission() {
  await new Promise((resolve) => window.setTimeout(resolve, 450))
  if (new URLSearchParams(window.location.search).get('demoSubmissionError') === '1') {
    throw new Error('simulated_demo_failure')
  }
  return {
    ok: true,
    demo: true,
    reference: `DEMO-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
  }
}

async function submitAppointment(values: AppointmentRequestValues, requestKey: string | null) {
  const response = await fetch('/api/appointment', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(requestKey ? { 'Idempotency-Key': requestKey } : {}),
    },
    body: JSON.stringify(values),
    signal: AbortSignal.timeout(10_000),
  })
  const result = (await response.json()) as {
    ok?: boolean
    demo?: boolean
    reference?: string
    code?: string
  }
  if (!response.ok || !result.ok) throw new Error(result.code ?? 'submission_failed')
  return { ok: true, demo: Boolean(result.demo), reference: result.reference ?? 'SK-PENDING' }
}
