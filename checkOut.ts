import { loginpage } from "./../pages/loginPage";
import { categories } from "./../pages/categories";
import { shoppingCart } from "./../pages/shoppingCart";
import { expect } from "@playwright/test";
import { Page } from "@playwright/test";

export class CheckOut extends shoppingCart{

async Billingaddress()
{
    await this.page.locator("//select[@id='billing-address-select']").selectOption({label :"New Address"})
// this.page.locator("//select[@id='BillingNewAddress_CountryId']").selectOption({label:"Canada"})
await this.page.locator('#BillingNewAddress_CountryId').selectOption({ label: "United States" });
// ✅ Add this (VERY IMPORTANT)
await this.page.locator('#BillingNewAddress_StateProvinceId').selectOption({ index: 1 });
await this.page.locator("//input[@id='BillingNewAddress_City']").fill("CBE")
await this.page.locator("//input[@id='BillingNewAddress_Address1']").fill("ABC")
await this.page.locator("//input[@id='BillingNewAddress_ZipPostalCode']").fill("453485")
await this.page.locator("//input[@id='BillingNewAddress_PhoneNumber']").fill("7654321907")
 await expect(this.page.locator("//input[@id='BillingNewAddress_Email']")).toHaveValue("test123h@gmail.com")
 await this.page.locator('#billing-buttons-container input[value="Continue"]').click();
//ait this.page.waitForTimeout(10000)
}
async Shippingaddress()
{
    await expect(this.page.locator("//select[@id='shipping-address-select']")).toBeVisible()
    await this.page.locator("//div[@id='shipping-buttons-container']/input").click()

}

async Shippingmethod(){
await this.page.locator("//input[@id='shippingoption_1']").click()
await this.page.locator("//div[@id='shipping-method-buttons-container']/input").click()
}

async Paymentmethod()
{
   await this.page.locator("//input[@id='paymentmethod_2']").click()
   await this.page.locator("//div[@id='payment-method-buttons-container']/input").click()
}
async PaymentInfo()
{
await this.page.locator("//select[@id='CreditCardType']").selectOption({label: "Amex"})
await this.page.locator("//div[@id='payment-info-buttons-container']/input").click()
await expect(this.page.locator("//li[text()='Enter cardholder name']")).toBeVisible()
await this.page.locator("//input[@id='CardholderName']").fill("Ganesh")
await this.page.locator("//input[@id='CardNumber']").fill("1234567890123456789012")
await this.page.locator("//select[@id='ExpireMonth']").selectOption({label:'03'})
await this.page.locator("//select[@id='ExpireYear']").selectOption({label:'2035'})
await this.page.locator("//input[@id='CardCode']").fill("345")
await this.page.locator("//div[@id='payment-info-buttons-container']/input").click()

}
async ConfirmOrder()
{
// await this.page.locator("//a[text()='Back']").last().click()
await expect(this.page.locator("//li[contains(text(),'Email: test123h@gmail.com')]").last()).toBeVisible()
await this.page.locator("//input[@class='button-1 confirm-order-next-step-button']").click()
// await this.page.waitForTimeout(2000)
}

async orderConfirmation()
{
    await expect(this.page.locator("//div[@class='title']/strong")).toHaveText("Your order has been successfully processed!")
    
}


}