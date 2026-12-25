import { test, expect } from '@playwright/test'

test('private demo keeps indexing safeguards and approved metadata', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('SK Dental Care | Dental Clinic in Tiruppur')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex, nofollow, noarchive',
  )
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0)
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
})

test('appointment remains lazy-loaded and map loads automatically near contact', async ({
  page,
}) => {
  await page.goto('/')
  const mapFrame = page.locator('iframe[title="SK Dental Care map location"]')
  await expect(mapFrame).toHaveCount(0)
  await page.evaluate(() => document.getElementById('appointment')?.scrollIntoView())
  await expect(page.getByRole('heading', { name: 'Request an appointment' }).last()).toBeVisible({
    timeout: 30_000,
  })
  await expect(page.getByRole('button', { name: /Request Appointment/i })).toBeVisible()

  await page.locator('#contact').scrollIntoViewIfNeeded()
  await expect(mapFrame).toHaveCount(1)
  await expect(mapFrame).toHaveAttribute('src', /11\.2074936,77\.3593772/)
})

test('captures Phase 05 responsive evidence', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.screenshot({ path: 'docs/screenshots/phase-05/desktop.png', fullPage: true })

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.screenshot({ path: 'docs/screenshots/phase-05/mobile.png', fullPage: true })

  await page.locator('#appointment').scrollIntoViewIfNeeded()
  await page.screenshot({ path: 'docs/screenshots/phase-05/appointment-workflow.png' })
})
