import {test , expect} from '@playwright/test';

test.beforeEach('User Facing Locator', async ({page}) => {
//User Facing Locator in Playwright

//User Facing Locator na, user screen-la paakura maadhiri elements-a identify pannuradhu. 
// Idhu recommended approach because UI change aanaalum tests stable-a irukkum.


//User Facing Locators are Playwright locators that identify elements 
// the same way users interact with them, 
// such as role, text, label, placeholder, and alt text.
//  They improve test readability, accessibility, and maintainability.
    await page.goto('http://localhost:4200/pages/iot-dashboard')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
    await page.getByRole('textbox',{name:'Email'}).first().click()
      await page.getByRole('button',{name:'Sign in'}).first().click()
    await page.getByLabel('Email').first().click()
    await page.getByPlaceholder('Message').click()
    await page.getByText('Basic form').click()
    await page.getByTitle('IoT Dashboard').click()
})


test('locator child elements Syntax',async ({page})=>{
  //Oru parent locator-kulla irukkura child element-a access panna 
  // .locator(), .getByRole(), .getByText() use pannalaam.
  
 // "A child element locator is used to find an element inside a parent element. 
 // In Playwright, this can be achieved using locator chaining such as 
 // parentLocator.locator(childSelector) or parentLocator.getByRole() 
 // to scope the search within the parent element."
  await page.goto('http://localhost:4200/pages/iot-dashboard')
    await page.getByText('Forms').click()

    await page.getByText('Form Layouts').click()

    await page.locator('nb-card nb-radio :text-is("Option 1")').click() //nb-card ah locate panni andha card kulla irukkura nb-radio kulla irukkura "Option 1" text ah click pannum.
    
    await page.locator('nb-card').locator('nb-radio').locator(':text-is("Option 2")').click() 

    await page.locator('nb-card') .getByRole('button',{name:"Sign in"}).first().click()
    
    await page.locator('nb-card').nth(3).getByRole('button').click()
})

test('locator Parent elements',async ({page})=>{
    await page.goto('http://localhost:4200/pages/iot-dashboard')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
await page.locator('nb-card' ,  {hasText :"Form without labels"})   .getByRole('textbox',{name:"Recipients"}).click()
 //Ella nb-card um search pannum."Form without labels" text irukkura
 // nb-card ah select pannum.Andha card kulla "Recipients" textbox ah click pannum.
    await page.locator('nb-card',{has :page.locator('#inputEmail1')}).getByRole('textbox',{name:"Email"}).click()
//#inputEmail1 irukkura nb-card ah kandupidikkum.Andha card kulla irukkura Email textbox ah click pannum.
// hasText = "Text paathu parent find pannu"

// has = "Child paathu parent find pannu"

// filter = "Already kedaicha elements la filter pannu"
    await page.locator('nb-card') .filter({hasText :"Basic form"})  .getByRole('textbox',{name:"Email"}).click()

await page.locator('nb-card').filter({has :page.locator('.status-danger')}).getByRole('textbox',{name:"Password"}).click()

await page.locator('nb-card').filter({has:page.locator('nb-checkbox')})  .filter({hasText:"Sign in"})  
.getByRole('textbox',{name:"Email"}).click() 
//"Checkbox irukkura 'Sign in' card ah find panni, adhula irukkura Email textbox ah click pannu."



//parent traversel ,Mostly Not Recomended Why Means? DOM Will any Time Will Be Change
await page.locator(':text-is("Using the Grid")')   .locator('..')  .getByRole('textbox' ,{name:"Email"}).click()
})



test("Reusing Element" , async({page})=>{

  //Reusing Element means storing a frequently used locator in a variable and using it multiple times in a test. 
  // This reduces code duplication, improves readability, and makes test maintenance easier.

  //Reusing Element na, ore locator-a multiple times use panna vendiya situation-la, 
  // adha oru variable-la store panni reuse pannuradhu.
       await page.goto('http://localhost:4200/pages/iot-dashboard')

    await page.getByText('Forms').click()

    await page.getByText('Form Layouts').click()
    
 await page.locator('nb-card') .filter({hasText :"Basic form"})  .getByRole('textbox',{name:"Email"}).fill('test@gmail.com')

 await page.locator('nb-card') .filter({hasText :"Basic form"})  .getByRole('textbox',{name:"Password"}).fill('Welcome@123')

  await page.locator('nb-card') .filter({hasText :"Basic form"})  .getByRole('button',{name:"Submit"}).click()
  
})

test("Reusing Locator Common Elements" , async({page})=>{
  //Reusing Locator Common Elements na, repeated-a use aagura common locator-a oru variable-la store panni,
  //  adhukulla irukkura child elements-a access pannuradhu.
    await page.goto('http://localhost:4200/pages/iot-dashboard')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()

    const basicForm = page.locator('nb-card') .filter({hasText :"Basic form"})
    const emailField = basicForm.getByRole('textbox',{name:"Email"})
    await emailField.fill('deepak@gmail.com')

    const passwordField = basicForm.getByRole('textbox', {name:"Password"})
    await passwordField.fill("Welcome@123")


    await basicForm.locator("nb-checkbox").click()
    await basicForm.getByRole('button',{name:"Submit"}).click()
    await expect(emailField).toHaveValue("deepak@gmail.com")
    await expect(passwordField).toHaveValue("Welcome@123")

  //Reusing Locator Common Elements means storing a common parent locator and frequently used child locators in variables,
  //  then reusing them throughout the test. This improves readability, reduces duplicate code, 
  // and makes maintenance easier when the UI changes.
})




test("Extracting Values" , async({page})=>{
 // Extracting Values is the process of retrieving text, attributes, input data, 
 // or other information from web elements and storing them in variables for 
 // validation, comparison, or reuse during test automation.
    //Single Test Values
    await page.goto('http://localhost:4200/pages/iot-dashboard');
    await page.getByText('Forms').click();
    await page.getByText('Form Layouts').click();

   const basicForm = page.locator('nb-card') .filter({hasText :"Basic form"})
   const buttonText = await basicForm.locator('button').textContent()
   await expect(buttonText).toEqual("Submit")

   //all Text Values

   const AllRadioButtonLabels = await page.locator("nb-radio").allTextContents()
    expect(AllRadioButtonLabels).toContain("Option 1")


   //input Values

        const emailField = basicForm.getByRole('textbox',{name:"Email"})
        await emailField.fill('test@gmail.com')

        const emailValues = await emailField.inputValue()
        expect(emailValues).toEqual('test@gmail.com')

        const placeholderValues = await emailField.getAttribute('placeholder')
        expect(placeholderValues).toEqual('Email')
    })

test("Two  Type Of assertions",async ({page})=>{
    await page.goto('http://localhost:4200/pages/iot-dashboard');
    await page.getByText('Forms').click();
    await page.getByText('Form Layouts').click();

//General assertions
const value = 5
expect(value).toEqual(5)


  const basicFormButton = page.locator('nb-card') .filter({hasText :"Basic form"}) .locator('button')
   const text = await basicFormButton.textContent()
  expect(text).toEqual('Submit')


  //Locator assertions
  await expect(basicFormButton).toHaveText('Submit')

  //Soft assertions
  // await expect.soft(basicFormButton).toHaveText('Submit5')
    await expect.soft(basicFormButton).toHaveText('Submit')

  await basicFormButton.click()
})