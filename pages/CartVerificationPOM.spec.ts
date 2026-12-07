import {expect, test} from "@playwright/test";
import {LoginPage} from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { CartPage } from "../pages/CartPage";

test("Verification Of Cart", async({page}) =>{
    const loginPage = new LoginPage(page);
    await loginPage.openApplication();
    await loginPage.login("standard_user", "secret_sauce");

    const homePage = new HomePage(page);
    await expect(homePage.homePageTitle).toHaveText("Swag Labs");
    await homePage.backPackAddToCart();
    await expect (homePage.cartIcon).toHaveText("1");
    await expect(homePage.removeButton).toBeVisible();
    await homePage.gotoCartPage(); 

    const cartPage = new CartPage(page);
    await expect(cartPage.backPackItemLink).toHaveText("Sauce Labs Backpack");

})