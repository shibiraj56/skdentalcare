import { expect, test, type Page } from '@playwright/test'

const widths = [320, 360, 375, 390, 393, 412, 430, 768, 1024, 1280, 1440, 1920]

async function expectInsideViewport(page: Page, selector: string) {
  const box = await page.locator(selector).first().boundingBox()
  expect(box, `${selector} should be rendered`).not.toBeNull()
  if (!box) return
  const viewport = page.viewportSize()
  expect(box.x, `${selector} starts outside the viewport`).toBeGreaterThanOrEqual(-1)
  expect(box.x + box.width, `${selector} ends outside the viewport`).toBeLessThanOrEqual(
    (viewport?.width ?? 0) + 1,
  )
}

test.describe('Phase 07.2 responsive layout', () => {
  for (const width of widths) {
    test(`has no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 922 })
      await page.goto('/')
      await page.locator('img[src*="hero-indian-smile"]').waitFor({ state: 'visible' })
      await page.waitForTimeout(900)

      const dimensions = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }))
      expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth + 1)

      await expectInsideViewport(page, 'header')
      await expectInsideViewport(page, 'header + div')
      await expectInsideViewport(page, '#hero-title')
      await expectInsideViewport(page, '#hero-title + p')
      await expectInsideViewport(page, '#home .mt-9')
    })
  }

  for (const [width, height] of [
    [320, 568],
    [412, 922],
    [768, 1024],
    [1024, 768],
    [1440, 900],
  ]) {
    test(`keeps the shell inside a ${width}x${height} viewport`, async ({ page }) => {
      await page.setViewportSize({ width, height })
      await page.goto('/')
      await page.locator('img[src*="hero-indian-smile"]').waitFor({ state: 'visible' })
      await page.waitForTimeout(900)
      await expectInsideViewport(page, 'header')
      await expectInsideViewport(page, '#hero-title')

      if (width === 412) {
        await page.screenshot({
          path: 'docs/screenshots/phase-07.2/after-412x922.png',
          fullPage: false,
        })
      }
      if (width === 1440) {
        await page.screenshot({
          path: 'docs/screenshots/phase-07.2/after-1440x900.png',
          fullPage: false,
        })
      }
    })
  }
})
