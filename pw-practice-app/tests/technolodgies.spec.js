import { test, expect } from '@playwright/test'

test('dropdown Handling', async ({ page }) => {

  await page.goto('https://letcode.in/dropdowns')

  // single select
  const singledropdown = page.locator('select#fruits')
  await singledropdown.selectOption({ label: 'Banana' })
  const dropdownText = await singledropdown.locator('option:checked').textContent()
  console.log(dropdownText)
  expect(dropdownText?.trim()).toBe('Banana')

  // multi select
  const multi = page.locator('select#superheros')
  await multi.selectOption([{ index: 1 }, { value: 'ta' }, { label: 'Captain America' }])
  const multidropdown = await multi.locator('option:checked').allTextContents()
  console.log(multidropdown)
  expect(multidropdown).toHaveLength(3)
  expect(multidropdown).toContain('Captain America')

})
