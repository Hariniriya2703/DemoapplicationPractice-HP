import { CheckOut } from "./../pages/checkOut";
import { expect, Page, test } from "@playwright/test"

    test("Confirm Order using POM", async({page})=>{

        let order=new CheckOut(page)
        await order.launchurl()
        await order.Login("test123h@gmail.com", "Test@12345")
        await order.electronics()
        await order.cart()
        await order.discountcoupon()
        await order.estimateShipping()
        await order.checkout()
        await order.Billingaddress()
        await order.Shippingaddress()
        await order.Shippingmethod()
        await order.Paymentmethod()
       await order.PaymentInfo()
       await order.ConfirmOrder()
       await order.orderConfirmation()
       console.log("TEST COMPLETED SUCCESSFULLY");
    })

    
