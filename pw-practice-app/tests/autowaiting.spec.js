import {test , expect} from '@playwright/test';
import { timeout } from 'rxjs-compat/operator/timeout';


test.beforeEach(async({page}) =>{
await page.goto('http://uitestingplayground.com/ajax')
    await page.getByText('Button Triggering AJAX Request').click()
})


test('Auto Waiting - Click Success Button', async ({ page }) => {
    const SuccessButton = page.locator(".bg-success")
        await SuccessButton.click()

})

test('Auto Waiting - Wait for Success Message after AJAX Request',async({page}) =>{
    const SuccessButton = page.locator(".bg-success")
    const text = await SuccessButton.textContent()
    expect(text).toEqual("Data loaded with AJAX get request.")

})

test('Explicit Wait - Wait for Success Message to be Attached',async({page}) =>{
    const SuccessButton = page.locator(".bg-success")
      await SuccessButton.waitFor({state:"attached"})
    const text = await SuccessButton.allTextContents()

})
 
 
test('Auto Retry Assertion with Custom Timeout',async({page}) =>{

    const SuccessButton = page.locator(".bg-success")
     await expect(SuccessButton).toHaveText("Data loaded with AJAX get request.",{timeout:15800})

})

 
test('Explicit Wait - Wait for Selector Before Validating Text',async({page}) =>{
    //--wait for Element---
    const SuccessButton = page.locator('.bg-success')
    await page.waitForSelector('.bg-success')
      const text = await SuccessButton.allTextContents()
      expect(text).toContain("Data loaded with AJAX get request.")

})



test('Explicit Wait - Wait for API Response Before Validating Success Message', async ({ page }) => {
     const SuccessButton = page.locator('.bg-success')
//Wait For Particular Response
await page.waitForResponse("http://uitestingplayground.com/ajaxdata")
      const text = await SuccessButton.allTextContents()
      expect(text).toContain("Data loaded with AJAX get request.")

})


test('Network idle', async ({ page }) => {
     const SuccessButton = page.locator('.bg-success')
//Wait For Network calls to be Completed
await page.waitForLoadState('networkidle')
      const text = await SuccessButton.allTextContents()
      expect(text).toContain("Data loaded with AJAX get request.")

})