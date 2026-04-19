import { loginpage } from "./../pages/loginPage";

export class categories extends loginpage{

    async books(){

    }
    async computers(){

    }
    async electronics()
    {
     await this.page.locator("//a[contains(text(),'Electronics')]").last().click()
    //  await this.page.waitForTimeout(2000)
    await this.page.locator("//a[contains(text(),'Cell phones')]").last().click()
    await this.page.locator("//select[@id='products-orderby']").selectOption({label:"Name: A to Z"})
    await this.page.locator("//img[@src='https://demowebshop.tricentis.com/content/images/thumbs/0000218_smartphone_125.png']").click()
    await this.page.locator("//input[@id='add-to-wishlist-button-43']").click()
    await this.page.locator("//input[@class='button-1 add-to-cart-button']").click()
    }

    
}