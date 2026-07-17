import {test} from '@playwright/test'
import { first } from 'rxjs-compat/operator/first';

test("Flowzo",async({page}) =>{

    await page.goto("https://app.flowzo.ai/sign-in")

   await page.getByText('Sign in with Company Account').click();

     await page.locator("div") .filter({hasText :"Welcome back"})  .getByPlaceholder("Enterprise Name").fill('calsofttech.com')

      await page.locator("div") .filter({hasText :"Welcome back"})  .getByPlaceholder('Enter your email or username').fill('testingsales@gmail.com')

    await page.locator("div") .filter({hasText :"Welcome back"})  .getByPlaceholder("Password").fill('Welcome@123')


    await page.locator('button:has-text("Sign in to Dashboard")').click();
    
  
})

