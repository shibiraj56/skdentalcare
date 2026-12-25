import { test, expect } from '@playwright/test'

test.use({ video: 'on' })

test('captures Phase 06.2 client presentation evidence', async ({ page, browserName }) => {
  test.skip(
    browserName !== 'chromium',
    'Client presentation evidence is captured once from Chromium.',
  )
  const dir = 'docs/screenshots/phase-06.2'

  await page.setViewportSize({ width: 1366, height: 768 })
  await page.goto('/')
  await settleHero(page)
  await page.screenshot({ path: `${dir}/desktop-first-1366.png` })

  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await settleHero(page)
  await page.screenshot({ path: `${dir}/desktop-first-1440.png` })
  await page.screenshot({ path: `${dir}/full-desktop.png`, fullPage: true })

  await page.locator('#treatments').scrollIntoViewIfNeeded()
  await page.locator('#treatments').screenshot({ path: `${dir}/treatment-showcase.png` })
  await page.locator('#appointment').scrollIntoViewIfNeeded()
  await page.screenshot({ path: `${dir}/appointment-form.png` })
  await page.locator('#contact').scrollIntoViewIfNeeded()
  await expect(page.locator('iframe[title="SK Dental Care map location"]')).toHaveCount(1)
  await page.screenshot({ path: `${dir}/contact-section.png` })
  await page.locator('footer').scrollIntoViewIfNeeded()
  await page.screenshot({ path: `${dir}/footer.png` })

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await settleHero(page)
  await page.screenshot({ path: `${dir}/mobile-first.png` })
  await page.locator('#appointment').scrollIntoViewIfNeeded()
  await page.screenshot({ path: `${dir}/full-mobile.png`, fullPage: true })
  await page.locator('#contact').scrollIntoViewIfNeeded()
  await expect(page.locator('iframe[title="SK Dental Care map location"]')).toHaveCount(1)
  await page.screenshot({ path: `${dir}/contact-section-mobile.png` })

  await page.locator('#fullName').fill('Synthetic QA Patient')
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

async function settleHero(page: import('@playwright/test').Page) {
  await page.locator('img[src*="hero-indian-smile"]').waitFor({ state: 'visible' })
  await page.waitForTimeout(900)
}
