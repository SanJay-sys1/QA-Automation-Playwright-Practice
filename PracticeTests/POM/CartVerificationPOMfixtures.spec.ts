import {expect} from "@playwright/test";
import {test} from "../fixtures/POMfixtures";


test("Verification Of Cart", async({page, loginPage, homePage, cartPage}) =>{
    await loginPage.openApplication();
    await loginPage.login("standard_user", "secret_sauce");
    await expect(homePage.homePageTitle).toHaveText("Swag Labs");
    await homePage.backPackAddToCart();
    await expect (homePage.cartIcon).toHaveText("1");
    await expect(homePage.removeButton).toBeVisible();
    await homePage.gotoCartPage(); 
    await expect(cartPage.backPackItemLink).toHaveText("Sauce Labs Backpack");

})