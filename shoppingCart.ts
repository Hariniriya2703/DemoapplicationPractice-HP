import { loginpage } from "./../pages/loginPage";
import { categories } from "./../pages/categories";
import { Page } from "playwright-core";
export class shoppingCart extends categories{

    async cart()
    {
        await this.page.locator("//a[@class='ico-cart']/span").first().click()

    }
    async removefromcart()
    {
        await this.page.locator("//td[@class='remove-from-cart']//input").click()
        await this.page.locator("//div[@class='common-buttons']/input").first().click()

    }
    async continueshopping()
    {
        await this.page.locator("//div[@class='common-buttons']/input").last().click()
    }

    async discountcoupon()
    {
        await this.page.locator("//input[@class='discount-coupon-code']").fill("ASDSD23")
        await this.page.locator("//input[@class='button-2 apply-discount-coupon-code-button']").click()

    }

    async giftcard()
    {
        await this.page.locator("//input[@class='gift-card-coupon-code']").fill("DSHGFSHGSHD324SDfds")
        await this.page.locator("//input[@class='button-2 apply-gift-card-coupon-code-button']").click()
    }

    async estimateShipping()
{
    await this.page.locator("//select[@id='CountryId']").selectOption({label: "India"})
    await this.page.locator("//input[@id='ZipPostalCode']").fill("456722")
    await this.page.locator("//input[@class='button-2 estimate-shipping-button']").click()

}

async checkout()
{
    await this.page.locator("//input[@id='termsofservice']").click()
    await this.page.locator("//button[contains(text(),'Checkout')]").click()

}





}