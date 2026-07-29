import { test, expect } from '@playwright/test';

test.beforeEach('Ui Componenents Datepicker ',async({page})=>{
    await page.goto('http://localhost:4200/pages/iot-dashboard')
    await page.getByText('Forms').click()
    await page.getByText('Datepicker').click()
})
test('datepicker location',async({page})=>{

const CalenderInputField = await page.getByPlaceholder('Form Picker')
await CalenderInputField.click()

await page.locator('[class="day-cell ng-star-inserted"]').getByText('14').click()
})


test('datepicker location exact Match',async({page})=>{

const CalenderInputField = await page.getByPlaceholder('Form Picker')
await CalenderInputField.click()

await page.locator('[class="day-cell ng-star-inserted"]').getByText('1',{exact:true}).click()
await expect(CalenderInputField).toHaveValue('Jul 1, 2026')
})


