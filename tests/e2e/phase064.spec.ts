import { expect, test } from '@playwright/test'
import { buildAppointmentEmail } from '../../src/lib/appointment-email'

test('captures Phase 06.4 enquiry and email evidence', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Phase 06.4 evidence is captured once from Chromium.')
  const dir = 'docs/screenshots/phase-06.4'
  const fillValidForm = async () => {
    await page.locator('#fullName').fill('Synthetic QA Patient')
    await page.locator('#mobileNumber').fill('+91 98765 43210')
    const date = new Date()
    date.setDate(date.getDate() + 1)
    await page.locator('#preferredDate').fill(date.toISOString().slice(0, 10))
    await page.locator('#preferredTime').selectOption('morning')
    await page.locator('#consultationCategory').selectOption('general-enquiry')
    await page.locator('input[type="checkbox"]').first().check()
  }

  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.locator('#appointment').scrollIntoViewIfNeeded()
  await page.screenshot({ path: `${dir}/desktop-appointment-form.png` })
  await page.locator('#mobileNumber').fill('12345')
  await page.getByRole('button', { name: /Request Appointment/i }).click()
  await page.screenshot({ path: `${dir}/validation-errors.png` })

  await page.goto('/')
  await page.locator('#appointment').scrollIntoViewIfNeeded()
  await fillValidForm()
  await page.getByRole('button', { name: /Request Appointment/i }).click()
  await page.screenshot({ path: `${dir}/loading-state.png` })
  await expect(page.getByText('Appointment enquiry submitted!')).toBeVisible()
  await page.screenshot({ path: `${dir}/mocked-success-state.png` })
  await expect(page.getByRole('button', { name: /Contact on WhatsApp/i })).toBeDisabled()

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.locator('#appointment').scrollIntoViewIfNeeded()
  await page.screenshot({ path: `${dir}/mobile-appointment-form.png` })

  await page.goto('/?demoSubmissionError=1')
  await page.locator('#appointment').scrollIntoViewIfNeeded()
  await fillValidForm()
  await page.getByRole('button', { name: /Request Appointment/i }).click()
  await expect(page.getByText(/couldn't submit your enquiry/i)).toBeVisible()
  await page.screenshot({ path: `${dir}/submission-failure-state.png` })

  await page.locator('#contact').scrollIntoViewIfNeeded()
  await expect(page.locator('iframe[title="SK Dental Care map location"]')).toHaveCount(1)
  await page.screenshot({ path: `${dir}/contact-map.png` })

  const email = buildAppointmentEmail({
    values: {
      fullName: 'Synthetic QA Patient',
      mobileNumber: '+91 98765 43210',
      preferredDate: '2099-01-02',
      preferredTime: 'morning',
      consultationCategory: 'general-enquiry',
      whatsappConsent: false,
    },
    reference: 'SK-DEMO-1234',
    submittedAt: '2 Jan 2099, 10:00',
    directionsUrl: 'https://maps.app.goo.gl/EnytmhA37KW9bnJ19',
  })
  await page.setContent(email.html)
  await page.screenshot({ path: `${dir}/email-template-preview.png`, fullPage: true })
})
