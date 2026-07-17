import {test, expect} from '@playwright/test';
test.beforeEach("Ui Components Dialog box",async({page})=>{
    await page.goto("http://localhost:4200/pages/iot-dashboard")
    
  await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()
})