import { expect, test } from '@playwright/test'

for (const width of [320, 360, 375, 393, 412]) {
  test(`name and one red ring fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 667 })
    await page.goto('/too-small/')
    await expect(page).toHaveTitle('Too Small?')
    const title = page.getByRole('heading', { name: 'Too Small?', level: 1 })
    await expect(title).toBeVisible()
    await page.evaluate(() => document.fonts.ready)
    await expect(title).toBeInViewport({ ratio: 1 })

    const ring = page.locator('main svg circle')
    await expect(ring).toHaveCount(1)
    await expect(ring).toHaveCSS('stroke', 'rgb(217, 15, 43)')
    await expect(ring).toHaveCSS('fill', 'none')
    await expect(page.locator('main svg')).toBeInViewport({ ratio: 1 })
    const bounds = await ring.boundingBox()
    expect(bounds?.width).toBeGreaterThan(0)
    expect(bounds?.width).toEqual(bounds?.height)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  })
}
