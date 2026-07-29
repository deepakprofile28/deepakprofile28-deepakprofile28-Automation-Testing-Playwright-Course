import { test, expect } from '@playwright/test'
test.beforeEach('iframe', async ({page})=>{
  await page.goto('https://www.globalsqa.com/demo-site/draganddrop/')
})
test('drag and drop with iframe', async ({page}) => {
  

    const frame = page.frameLocator('[rel-title="Photo Manager"] iframe')
    await frame.locator('li', {hasText: 'High Tatras 2'}).dragTo(frame.locator('#trash'))
})

test('iframe method 2', async ({page}) => {
 const frame = page.frameLocator('[rel-title="Photo Manager"] iframe')
    await frame.locator('li', {hasText: 'High Tatras 2'}).dragTo(frame.locator('#trash'))
    await frame.locator('li', {hasText: 'High Tatras 4'}).hover()
    await page.mouse.down()
    await frame.locator('#trash').hover()
    await page.mouse.up()
    await expect(frame.locator('#trash li')).toHaveText('High Tatras 4','High Tatras 2')
    })