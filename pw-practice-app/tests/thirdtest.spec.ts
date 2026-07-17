import {test} from '@playwright/test';

test('login with facebook account',async ({page})=>{
await page.goto('https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2F')
await page.getByText('Log in to Facebook').click();
    await page.getByLabel('Email address or mobile number').click()
    await page.getByLabel('Password').click()
await page.getByRole('button',{name:'Log in'}).click()

})