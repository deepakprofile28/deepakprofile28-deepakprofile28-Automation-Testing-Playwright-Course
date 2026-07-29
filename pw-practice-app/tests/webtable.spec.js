import {test, expect} from '@playwright/test';
test.beforeEach("Ui Components Webtable ",async({page})=>{
    await page.goto("http://localhost:4200/pages/iot-dashboard")
     await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()
          })
    test("web table 1 locator",async({page})=>{
      const targetRow = page.getByRole('row',{name :'twitter@outlook.com'})
    await targetRow.locator('.nb-edit').click()
})
   //get the row by any test in this row

test("web table 1 update the Age",async({page})=>{
     const targetRow = page.getByRole('row',{name :'twitter@outlook.com'})
    await targetRow.locator('.nb-edit').click()
     await page.locator('input-editor').getByPlaceholder('Age').clear()
          await page.locator('input-editor').getByPlaceholder('Age').fill('20')
await page.locator('.nb-checkmark').click()



})


test("web table 1 Row based on the Value in the column",async({page})=>{
  //row based on the value in the column
  await page.locator('.ng2-smart-pagination-nav').getByText("2").click()
//value in the column
const targetrowId = page.getByRole('row',{name:"11"}).filter({has :page.locator('td').nth(1).getByText('11')})
await targetrowId.locator('.nb-edit').click()
  await page.locator('input-editor').getByPlaceholder('E-mail').clear()
          await page.locator('input-editor').getByPlaceholder('E-mail').fill('test@test.com')
await page.locator('.nb-checkmark').click()
await expect(targetrowId.locator('td').nth(5)).toHaveText('test@test.com')

 
})

