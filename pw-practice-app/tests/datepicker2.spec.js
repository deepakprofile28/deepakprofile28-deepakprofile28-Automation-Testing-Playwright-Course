import { test, expect } from '@playwright/test';

test.beforeEach('Ui Componenents Datepicker ',async({page})=>{
    await page.goto('http://localhost:4200/pages/iot-dashboard')
    await page.getByText('Forms').click()
    await page.getByText('Datepicker').click()
})
test('datepicker Date object',async({page})=>{
    const CalenderInputField = await page.getByPlaceholder('Form Picker')
await CalenderInputField.click()
let date = new Date();
date.setDate(date.getDate()+1)
const expectedDate = date.getDate().toString()

await page.locator('[class="day-cell ng-star-inserted"]').getByText(expectedDate,{exact:true}).click()
await expect(CalenderInputField).toHaveValue('Jul 31, 2026')
})

test('datepicker Date object month',async({page})=>{
    const CalenderInputField = await page.getByPlaceholder('Form Picker')
await CalenderInputField.click()
let date = new Date();
date.setDate(date.getDate()+2)
const expectedDate = date.getDate().toString()
const expectedMonthShort = date.toLocaleString('EN-US', { month: 'short' })
const expectedYear = date.getFullYear()
const dateToAssert = `${expectedMonthShort} ${expectedDate}, ${expectedYear}`
await page.locator('[class="day-cell ng-star-inserted"]').getByText(expectedDate,{exact:true}).click()
await expect(CalenderInputField).toHaveValue(dateToAssert)
})

test('datepicker Date object month to month',async({page})=>{
    const CalenderInputField = await page.getByPlaceholder('Form Picker')
    await CalenderInputField.click()
    let date = new Date()
    date.setDate(date.getDate() + 500)
    const expectedDate = date.getDate().toString()

    const expectedMonthShort = date.toLocaleString('EN-US', { month: 'short' })
    const expectedMonthLong = date.toLocaleString('EN-US', { month: 'long' })
    const expectedYear = date.getFullYear()
    const dateToAssert = `${expectedMonthShort} ${expectedDate}, ${expectedYear}`

    let calenderMonthYear = await page.locator('nb-calendar-view-mode').textContent()
    const expectedClanderMonthYear = `${expectedMonthLong} ${expectedYear}`

    while(!calenderMonthYear.includes(expectedClanderMonthYear)){
        await page.locator('nb-calendar-pageable-navigation button').last().click()
        calenderMonthYear = await page.locator('nb-calendar-view-mode').textContent()
    }

    await page.locator('[class="day-cell ng-star-inserted"]').getByText(expectedDate,{exact:true}).click()
    await expect(CalenderInputField).toHaveValue(dateToAssert)
})