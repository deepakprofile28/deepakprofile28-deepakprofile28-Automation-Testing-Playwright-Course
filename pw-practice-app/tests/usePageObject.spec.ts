import {test } from '@playwright/test';
import { NavigatePage } from '../src/PageObject/navigatepage';
import { FormLayoutPage } from '../src/PageObject/form-layout-page';
import { DatepickerPage } from '../src/PageObject/datepicker-page';
test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4200');
});

test('Page Object Example', async ({ page }) => {
    const navigateTo = new NavigatePage(page);
    await navigateTo.formLayoutNavigation();
    await navigateTo.datepickerPage();
    await navigateTo.smartTablePage();
    await navigateTo.toastrPage();
    await navigateTo.tooltipPage();
});

test('Parameterized method', async ({ page }) => {
const navigateTo = new NavigatePage(page);
const formLayoutPage = new FormLayoutPage(page);
const datepickerPage = new DatepickerPage(page);
    await navigateTo.formLayoutNavigation();
await formLayoutPage.submitUsingTheGrid('test@example.com', 'password123', 'Option 1');
await formLayoutPage.submitusingInlineForm('John Doe', 'john@example.com', true);
await navigateTo.datepickerPage();
await datepickerPage.SelectCommonDatepickerDatefromToday(5);
})