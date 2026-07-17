

import { test } from '@playwright/test';


test('Navigation Case', async ({ page }) => {
  await page.goto('http://localhost:4200/pages/iot-dashboard');

  await page.getByText('Forms').click()
  await page.getByText('Form Layouts').click()
})

test('locator syntax Rules',async ({page}) =>{

   await page.goto('http://localhost:4200/pages/iot-dashboard');

  await page.getByText('Forms').click()
  await page.getByText('Form Layouts').click()
    //By Tag Name
await page.locator('input').click()
//By ID
await page.locator('#inputEmail1').click()
//By Class Value
await page.locator('.shape-rectangle').click()
//By Attribute Name
await page.locator('[placeholder="Email"]').click()
//By Attribute Name and Value
await page.locator('[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]').click()
//By Class Value
await page.locator('input[placeholder="Email"][class="nb-input"]').click()
//Combination of Tag Name, Attribute Name and Attribute Value
await page.locator('//*[@id="inputEmail1"]').click()
//by X-path (Not recommended)
await page.locator(':text("Using")').click()
//by Partial Text
await page.locator(':test-is("Using the Grid")').click()
//by exact Text match
})