import {Page} from '@playwright/test';

export class FormLayoutPage {
   private readonly page: Page;

   constructor(page: Page) {
    this.page = page;
}
// parameterized method
async submitUsingTheGrid(email: string, password: string, optionText: string) {
        const usingTheGridForm = this.page.locator('nb-card',{hasText:"Using the Grid"})
        await usingTheGridForm.getByRole('textbox',{name:"Email"}).fill(email);
      await usingTheGridForm.getByRole('textbox',{name:"Password"}).fill(password);
      await usingTheGridForm.getByLabel(optionText).check({force:true});
       await usingTheGridForm.getByRole('button',{name:"Sign in"}).click();
    } 

    /**
     * this method submits the inline form with the provided parameters.
     * @param fullName - the full name to be filled in the form
     * @param email - the email to be filled in the form
     * @param rememberMe - a boolean indicating whether to check the "Remember me" checkbox
     */
async submitusingInlineForm(fullName: string, email: string ,rememberMe: boolean) {
            const Inlineform = this.page.locator('nb-card',{hasText:"Inline form"})
await Inlineform.getByRole('textbox', {name:"jane doe"}).fill(fullName);
await Inlineform.getByRole('textbox', {name:"Email"}).fill(email);
if(rememberMe){
await Inlineform.getByLabel('Remember me').check({force:true});
}
await Inlineform.getByRole('button', {name:"Submit"}).click();
}
}