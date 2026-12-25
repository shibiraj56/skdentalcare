import { test, expect } from '@playwright/test'

test('captures final release candidate evidence', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Final evidence is captured once from Chromium.')

  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.screenshot({ path: 'docs/screenshots/phase-06/full-desktop.png', fullPage: true })
  await page.screenshot({ path: 'docs/screenshots/phase-06/hero.png' })

  await page.setViewportSize({ width: 768, height: 1024 })
  await page.goto('/')
  await page.screenshot({ path: 'docs/screenshots/phase-06/full-tablet.png', fullPage: true })

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open navigation' }).click()
  await page.screenshot({ path: 'docs/screenshots/phase-06/mobile-navigation.png' })
  await page
    .getByRole('dialog', { name: 'Mobile navigation' })
    .getByRole('button', { name: 'Close' })
    .click()
  await page.locator('#appointment').scrollIntoViewIfNeeded()
  await page.screenshot({ path: 'docs/screenshots/phase-06/full-mobile.png', fullPage: true })
  await page.screenshot({ path: 'docs/screenshots/phase-06/appointment-form.png' })

  await page.locator('#fullName').fill('Synthetic QA Patient & Family')
  await page.locator('#mobileNumber').fill('+91 98765 43210')
  const date = new Date()
  date.setDate(date.getDate() + 1)
  await page.locator('#preferredDate').fill(date.toISOString().slice(0, 10))
  await page.locator('#preferredTime').selectOption('morning')
  await page.locator('#consultationCategory').selectOption('general-enquiry')
  await page.locator('input[type="checkbox"]').first().check()
  await page.getByRole('button', { name: /Request Appointment/i }).click()
  await page.screenshot({ path: 'docs/screenshots/phase-06/whatsapp-preview.png' })

  await page.locator('#contact').scrollIntoViewIfNeeded()
  await page.screenshot({ path: 'docs/screenshots/phase-06/contact-section.png' })
  await expect(page.getByRole('button', { name: /Contact on WhatsApp/i })).toBeDisabled()
})
