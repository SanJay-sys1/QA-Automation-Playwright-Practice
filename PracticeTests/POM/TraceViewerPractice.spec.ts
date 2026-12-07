import {expect, test} from "@playwright/test"
 

test.beforeEach(async ({page}) => {
    await page.goto("https://www.saucedemo.com/")
    await page.locator('[data-test="username"]').fill("standard_user")
    await page.locator('[data-test="password"]').fill("secret_sauce")
    await page.locator('[data-test="login-button"]').click()     
})


test("Adding / Removing item to / from cart verification", async ({page}) => {
    //adding
    await page.getByText("Sauce Labs Backpack").click();
    await page.getByTestId('add-to-cart').click();
    await page.getByTestId('shopping-cart-link').click();
   
}) 

test("Empty cart verification", async ({page}) => {
    await page.locator(".shopping_cart_link").click();
    await expect(page.locator('.inventory_item_name')).not.toBeVisible(); 
})  