import { expect, test } from '@playwright/test'

test('visitor can travel from cover to the first build step', async ({ page }, testInfo) => {
  await page.goto('/#cover')
  await expect(page.getByRole('heading', { name: /bicycle no\. 1/i })).toBeVisible()
  await expect(page.getByText('38 component types')).toBeVisible()
  const coverScreenshot = await page.screenshot({ fullPage: true })
  await testInfo.attach('cover', { body: coverScreenshot, contentType: 'image/png' })
  await page.getByRole('button', { name: /open the boxes/i }).click()
  await expect(page.getByRole('heading', { name: /everything on the floor/i })).toBeVisible()
  await page.getByRole('button', { name: /find the tools/i }).click()
  await expect(page.getByRole('heading', { name: /seven useful objects/i })).toBeVisible()
  await page.getByRole('button', { name: /view the build/i }).click()
  await page.locator('.overview-step').first().click()
  await expect(page.getByRole('heading', { name: /make the floor look complicated/i })).toBeVisible()

  const screenshot = await page.screenshot({ fullPage: true })
  await testInfo.attach('first-step', { body: screenshot, contentType: 'image/png' })
})

test('deep links, arrow navigation, and browser history remain coherent', async ({ page }) => {
  await page.goto('/#step-07')
  await expect(page.getByRole('heading', { name: /put the air inside the rubber/i })).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(page).toHaveURL(/#step-08$/)
  await expect(page.getByRole('heading', { name: /choose exactly one speed/i })).toBeVisible()
  await page.goBack()
  await expect(page).toHaveURL(/#step-07$/)
})

test('mobile menu exposes the complete manual navigation', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Mobile-only behavior')
  await page.goto('/#step-14')
  await expect(page.getByRole('heading', { name: /distrust your own masterpiece/i })).toBeVisible()
  const menuButton = page.getByRole('button', { name: /toggle manual menu/i })
  await menuButton.click()
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('navigation', { name: 'Assembly steps' })).toBeVisible()
  const screenshot = await page.screenshot({ fullPage: true })
  await testInfo.attach('mobile-menu', { body: screenshot, contentType: 'image/png' })
})

test('print mode exposes the whole manual and hides the application shell', async ({ page }) => {
  await page.goto('/#cover')
  await page.emulateMedia({ media: 'print' })
  await expect(page.locator('.print-manual')).toBeVisible()
  await expect(page.locator('.app-shell')).toBeHidden()
  await expect(page.locator('.print-sheet')).toHaveCount(17)
})

test('core controls are keyboard reachable and labeled', async ({ page }) => {
  await page.goto('/#step-03')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: /skip to manual page/i })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('#manual-content')).toBeFocused()
  await expect(page.getByRole('navigation', { name: /step progress/i })).toBeVisible()
})
