import { test } from '@playwright/test';
test('instute method', async ({ page }) => {
  await page.goto('https://letcode.in/dropdowns');
 const singledropdown =await page.locator('//select[@id="fruits"]')
 await singledropdown.selectOption({index:1})
 const dropdownText =await singledropdown.locator('option:checked').textContent()
console.log(dropdownText)


const multi = await page.locator('//select[@id="superheros"]')
    await multi.selectOption([{index:1},{value:"ta"},{label:"Captain America"}])
    const multidropdown = await multi.locator('option:checked').allTextContents()
console.log(multidropdown)
})

