import { test, expect } from '@playwright/test';

test.beforeEach('ui-tooltips' ,async ({page})=>{
    await page.goto("http://localhost:4200/pages/iot-dashboard")
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Tooltip').click()
   
})

test('ui-tooltips locate the button' ,async ({page})=>{
     
const toolTips = await page.locator('nb-card',{hasText:"Tooltip Placements"})
await toolTips.getByRole('button',{name:"Top"}).hover()
})

test('ui-tooltips after hover tooltip appears' ,async ({page})=>{
     
const toolTipsbutton = await page.locator('nb-card',{hasText:"Tooltip Placements"})
await toolTipsbutton.getByRole('button',{name:"Top"}).hover()

page.getByRole("tooltip")
const tooltip = await page.locator('nb-tooltip').textContent()
expect (tooltip).toEqual("This is a tooltip")
})
