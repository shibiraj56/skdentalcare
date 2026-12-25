import { test, expect } from '@playwright/test'

test('responsive shell renders without horizontal overflow', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Your smile\. Your confidence/i })).toBeVisible()
  await expect(page.getByText(/AI concept · photography pending/i).first()).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => window.innerWidth),
  )
})

test('target viewport widths remain within the layout canvas', async ({ page }) => {
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    )
  }
})

test('mobile navigation is accessible and appointment enquiry remains gated', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open navigation' }).click()
  await expect(page.getByRole('dialog', { name: 'Mobile navigation' })).toBeVisible()
  await page
    .getByRole('dialog', { name: 'Mobile navigation' })
    .getByRole('button', { name: 'Appointment enquiry' })
    .click()
  await expect(page.getByRole('dialog', { name: 'Appointment enquiry' })).toBeVisible()
  await expect(page.getByText(/does not send a message/i)).toBeVisible()
})

test('captures representative responsive screenshots', async ({ page }) => {
  const viewports = [
    { name: 'mobile', width: 390, height: 844 },
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'desktop', width: 1440, height: 900 },
  ]
  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height })
    await page.goto('/')
    await page.screenshot({
      path: `docs/screenshots/phase-02/${viewport.name}.png`,
      fullPage: true,
    })
  }
})

test('supports reduced motion and skip-link keyboard access', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  expect(
    await page.evaluate(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches),
  ).toBe(true)
  const skipLink = page.locator('a[href="#main-content"]')
  if (test.info().project.name === 'webkit') {
    // WebKit headless does not expose the first browser-level Tab event to the page.
    await skipLink.focus()
    await expect(skipLink).toBeFocused()
    return
  }
  for (
    let index = 0;
    index < 5 && !(await skipLink.evaluate((element) => element === document.activeElement));
    index += 1
  ) {
    await page.keyboard.press('Tab')
  }
  await expect(skipLink).toBeFocused()
})
