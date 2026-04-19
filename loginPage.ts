import { Page } from '@playwright/test'

export class loginpage{
    page:Page
    constructor (page:Page){
        this.page = page
    }

    async launchurl(){
        await this.page.goto("https://demowebshop.tricentis.com/")
        // await this.page.waitForTimeout(2000)
    }

    async Login(Username:string,password:string){
        await this.page.locator("//a[text()='Log in']").click()
        await this.page.locator("//input[@id='Email']").fill(Username)
        await this.page.locator("//input[@id='Password']").fill(password)
        await this.page.locator("//input[@class='button-1 login-button']").click()
    }
}
