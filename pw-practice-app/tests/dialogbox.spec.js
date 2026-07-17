import { test, expect } from '@playwright/test';

test.beforeEach("Ui Components Dialog box",async({page})=>{
    await page.goto("http://localhost:4200/pages/iot-dashboard")
    
  await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()
})


test("Ui Components Dialog box method 1 ok cancel button",async({page})=>{
page.on('dialog',dialog=>{
    expect(dialog.message()).toEqual("Are you sure you want to delete?")
    dialog.accept()
})
await page.getByRole('table').locator('tr', {hasText: "mdo@gmail.com"}).locator('.nb-trash').click()
await expect(page.locator('table tr').first()).not.toHaveText('mdo@gmail.com')
})