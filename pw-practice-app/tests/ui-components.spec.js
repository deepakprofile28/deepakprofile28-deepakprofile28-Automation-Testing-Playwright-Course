import { test, expect } from '@playwright/test';

test.beforeEach("Ui Components",async({page})=>{
    await page.goto("http://localhost:4200/pages/iot-dashboard")
})

test.describe('form layout',()=>{

    test('Input Field', async ({page}) => {
         
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()

    const usingTheGridEmailInput = page.locator('nb-card',{hasText:"Using the Grid"}).getByRole('textbox',{name:"Email"})
    await usingTheGridEmailInput.fill("testing@gmail.com")
    await usingTheGridEmailInput.clear()
})

 test('Press Sequentialy  Input Field  ', async ({page}) => {
          
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()

    const usingTheGridEmailInput = page.locator('nb-card',{hasText:"Using the Grid"}).getByRole('textbox',{name:"Email"})
    await usingTheGridEmailInput.fill("testing@gmail.com")
    await usingTheGridEmailInput.clear()
    await usingTheGridEmailInput.pressSequentially('test2@test.com',{delay:100})
})


test('Generic Assertion  Input Field  ', async ({page}) => {
          
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()

    const usingTheGridEmailInput = page.locator('nb-card',{hasText:"Using the Grid"}).getByRole('textbox',{name:"Email"})
    await usingTheGridEmailInput.fill("testing@gmail.com")
    await usingTheGridEmailInput.clear()
    await usingTheGridEmailInput.pressSequentially('test2@test.com',{delay:500})
    //generic assertion
    const intputValue = await usingTheGridEmailInput.inputValue()
    expect(intputValue).toEqual("test2@test.com")

})

test('Local Assertion  Input Field  ', async ({page}) => {
          
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()

    const usingTheGridEmailInput = page.locator('nb-card',{hasText:"Using the Grid"}).getByRole('textbox',{name:"Email"})
    await usingTheGridEmailInput.fill("testing@gmail.com")
    await usingTheGridEmailInput.clear()
    await usingTheGridEmailInput.pressSequentially('test2@test.com',{delay:500})
        const intputValue = await usingTheGridEmailInput.inputValue()
    expect(intputValue).toEqual("test2@test.com")

//Local assertion
await expect(usingTheGridEmailInput).toHaveValue("test2@test.com")

})






test('Radio Button', async ({page}) => {
     await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
    const usingTheGridRadioButton = page.locator('nb-card',{hasText:"Using the Grid"}) 
    await usingTheGridRadioButton.getByLabel("Option 1").check({force:true})
})


test('Radio Button Using Get By Role', async ({page}) => {
     await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
    const usingTheGridRadioButton = page.locator('nb-card',{hasText:"Using the Grid"}) 
    await usingTheGridRadioButton.getByRole("radio", {name: "Option 1"}).check({force:true})
})


test('Radio Button Status', async ({page}) => {
     await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
    const RadioButtonStatus = page.locator('nb-card',{hasText:"Using the Grid"}) 
    await RadioButtonStatus.getByLabel("Option 1").check({force:true})
    const RadioStatus = await RadioButtonStatus.getByLabel("Option 1").isChecked()
    expect(RadioStatus).toBeTruthy()
})


test('Radio Button Status re-verify', async ({page}) => {
     await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
    const RadioButtonStatus = page.locator('nb-card',{hasText:"Using the Grid"}) 
    await RadioButtonStatus.getByLabel("Option 1").check({force:true})
    const RadioStatus = await RadioButtonStatus.getByLabel("Option 1").isChecked()
    expect(RadioStatus).toBeTruthy()
    //re-verify
    await expect(RadioButtonStatus.getByLabel("Option 1")).toBeChecked()
})


test('Verify radio button Boolean', async ({ page }) => {
         await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
    const RadioButtonStatus = page.locator('nb-card',{hasText:"Using the Grid"}) 
    await RadioButtonStatus.getByLabel("Option 2").check({force:true})
    expect(await RadioButtonStatus.getByLabel("Option 1").isChecked()).toBeFalsy()
    expect(await RadioButtonStatus.getByLabel("Option 2").isChecked()).toBeTruthy()
})


test('Checkbox', async({page}) =>{
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Toastr').click()  
     await page.getByRole('checkbox',{name:"Hide on click"}).click({force:true})
          await page.getByRole('checkbox',{name:"Hide on click"}).uncheck({force:true})
          await page.getByRole('checkbox',{name:"Hide on click"}).check({force:true})
          await page.getByRole('checkbox',{name:"Prevent arising of duplicate toast"}).check({force:true})

})


test('Select All Checkbox', async({page}) =>{
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Toastr').click()
      await page.getByRole('checkbox',{name:"Hide on click"}).uncheck({force:true})
          await page.getByRole('checkbox',{name:"Prevent arising of duplicate toast"}).check({force:true})
    const allBoxes = await page.getByRole('checkbox')
   for (const box of await allBoxes.all()){
    await box.check({force:true})
    expect(await box.isChecked()).toBeTruthy()
   }
})


test('Select All UnCheckbox', async({page}) =>{
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Toastr').click()
      await page.getByRole('checkbox',{name:"Hide on click"}).uncheck({force:true})
          await page.getByRole('checkbox',{name:"Prevent arising of duplicate toast"}).check({force:true})
    const allBoxes = await page.getByRole('checkbox')
   for (const box of await allBoxes.all()){
    await box.uncheck({force:true})
    expect(await box.isChecked()).toBeFalsy()
   }
})




})


