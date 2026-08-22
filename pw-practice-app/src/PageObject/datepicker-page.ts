import {expect, Page} from '@playwright/test';

export class DatepickerPage {
   private readonly page: Page;

   constructor(page: Page) {
    this.page = page;
}

async SelectCommonDatepickerDatefromToday(DaysFromToday: number) {

     const CalenderInputField = await this.page.getByPlaceholder('Form Picker')
await CalenderInputField.click()
let date = new Date();
date.setDate(date.getDate()+ DaysFromToday)
const expectedDate = date.getDate().toString()
const expectedMonthShort = date.toLocaleString('EN-US', { month: 'short' })
const expectedYear = date.getFullYear()
const dateToAssert = `${expectedMonthShort} ${expectedDate}, ${expectedYear}`
await this.page.locator('[class="day-cell ng-star-inserted"]').getByText(expectedDate,{exact:true}).click()
await expect(CalenderInputField).toHaveValue(dateToAssert)
}
}