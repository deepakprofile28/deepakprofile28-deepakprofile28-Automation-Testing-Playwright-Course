
import { test, expect } from '@playwright/test';

test.beforeEach("Ui Components",async({page})=>{
    await page.goto("http://localhost:4200/pages/iot-dashboard")
})
test ('list and dropdown ', async({page})=>{
    const dropdownlist = page.locator('ngx-header nb-select')
    await dropdownlist.click()

    page.getByRole("list")//when the list has a UL tag
    page.getByRole("listitem")//when the listitem has a LI tag
})


test ('list and dropdown method 1 ', async({page})=>{
 const  dropdownlist = await page.locator(' ngx-header nb-select').click()
})

test ('list and dropdown method 2 ', async({page})=>{
const  dropdownlist = page.locator('list').locator('nb-option')
})


test ('list and dropdown method 3 ', async({page})=>{
      
          await page.goto("http://localhost:4200/pages/iot-dashboard")

        const dropDownMenu = page.locator('ngx-header nb-select')
        await dropDownMenu.click()

        page.getByRole('list')//when the list has a UL tag
        page.getByRole('listitem')//when the listitem has a LI tag
    const optionList = page.locator('nb-option-list nb-option')
          await expect(optionList).toHaveText(["Light" ,"Dark", "Cosmic", "Corporate"])
await optionList.filter({hasText:"Cosmic"}).click()
    })


    test('list and dropdown method 4 detect by style color',async({page})=>{

        const dropDownMenu = page.locator('ngx-header nb-select')
        await dropDownMenu.click()

        page.getByRole('list')//when the list has a UL tag
        page.getByRole('listitem')//when the listitem has a LI tag
    const optionList = page.locator('nb-option-list nb-option')
          await expect(optionList).toHaveText(["Light" ,"Dark", "Cosmic", "Corporate"])
await optionList.filter({hasText:"Cosmic"}).click()
const ddlistColor = page.locator('nb-layout-header')
await expect(ddlistColor).toHaveCSS('background-color',"rgb(50, 50, 89)")



    })

     
    