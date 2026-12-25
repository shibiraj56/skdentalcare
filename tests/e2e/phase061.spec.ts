import { test, expect } from '@playwright/test'

test.use({ video: 'on' })

test('captures Phase 06.1 flagship visual evidence', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Flagship evidence is captured once from Chromium.')
  const dir = 'docs/screenshots/phase-06.1/after'

  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.screenshot({ path: `${dir}/full-desktop.png`, fullPage: true })
  await page.screenshot({ path: `${dir}/desktop-hero.png` })

  await page.locator('#treatments').scrollIntoViewIfNeeded()
  await page.locator('#treatments').screenshot({ path: `${dir}/treatment-bento.png` })
  await page.locator('#immersive-visual').scrollIntoViewIfNeeded()
  await page.locator('#immersive-visual').screenshot({ path: `${dir}/immersive-imagery.png` })
  await page.locator('#journey').scrollIntoViewIfNeeded()
  await page.locator('#journey').screenshot({ path: `${dir}/patient-journey.png` })
  await page.locator('#contact').scrollIntoViewIfNeeded()
  await page.screenshot({ path: `${dir}/contact-section.png` })
  await page.locator('footer').scrollIntoViewIfNeeded()
  await page.screenshot({ path: `${dir}/footer.png` })

  await page.setViewportSize({ width: 768, height: 1024 })
  await page.goto('/')
  await page.screenshot({ path: `${dir}/tablet-layout.png`, fullPage: true })

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.screenshot({ path: `${dir}/mobile-hero.png` })
  await page.locator('#appointment').scrollIntoViewIfNeeded()
  await page.screenshot({ path: `${dir}/full-mobile.png`, fullPage: true })
  await page.screenshot({ path: `${dir}/appointment-interface.png` })

  await page.locator('#fullName').fill('Synthetic QA Patient & Family')
  await page.locator('#mobileNumber').fill('+91 98765 43210')
  const date = new Date()
  date.setDate(date.getDate() + 1)
  await page.locator('#preferredDate').fill(date.toISOString().slice(0, 10))
  await page.locator('#preferredTime').selectOption('morning')
  await page.locator('#consultationCategory').selectOption('general-enquiry')
  await page.locator('input[type="checkbox"]').first().check()
  await page.getByRole('button', { name: /Request Appointment/i }).click()
  await page.screenshot({ path: `${dir}/whatsapp-preview.png` })
  await expect(page.getByRole('button', { name: /Contact on WhatsApp/i })).toBeDisabled()
})
