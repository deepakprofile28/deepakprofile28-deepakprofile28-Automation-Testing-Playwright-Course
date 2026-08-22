import {Locator, Page} from '@playwright/test';

 export class NavigatePage {
   
   private readonly page: Page
// readonly formLayoutMenu:Locator
// readonly datepickerMenu:Locator
// readonly smartTableMenu:Locator
// readonly toastrMenu:Locator
// readonly tooltipMenu:Locator



    constructor( page: Page) {
        this.page = page;
        // this.formLayoutMenu = page.getByText('Form Layouts')
        // this.datepickerMenu = page.getByText('Datepicker')
        // this.smartTableMenu = page.getByText('Smart Table')
        // this.toastrMenu = page.getByText('Toastr')
        // this.tooltipMenu = page.getByText('Tooltip')
    }
async formLayoutNavigation () {
 await this.groupByItem('Forms')
    await this.page.getByText('Form Layouts!').click()
    }

  
async datepickerPage(){
 await this.groupByItem('Forms')
 await this.page.waitForTimeout(1000)
    await this.page.getByText('Datepicker').click()
}

async smartTablePage(){
    await this.groupByItem('Tables & Data')
    await this.page.getByText('Smart Table').click() 
}

async toastrPage(){
    await this.groupByItem('Modal & Overlays')
    await this.page.getByText('Toastr').click()   
}

async tooltipPage(){
    await this.groupByItem('Modal & Overlays')
    await this.page.getByText('Tooltip').click()   
}  
private async groupByItem(groupByTitle:string){
    const groupMenuitem = this.page.getByTitle(groupByTitle)
    const expandedState = await groupMenuitem.getAttribute('aria-expanded')
    if(expandedState == 'false'){
        await groupMenuitem.click()
    }
}
 }