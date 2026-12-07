import {test} from '@playwright/test';

test("PracticeLocator", async ({ page }) => {
    await page.goto("https://saucedemo.com/");
    await page.locator("//*[@name='user-name']").fill("standard_user");
    // await page.locator("//*[@name='password']").fill("secret_sauce");
    await page.locator("input#password").fill("secret_sauce");
    await page.locator(".submit-button" ).click();
    // await page.locator("input[value='Login']").click();   
    // await page.locator("//*[@name='login-button']").click();

    await page.locator("text='Sauce Labs Backpack'").click();
    await page.locator(".btn_secondary").click();
    await page.locator("text='Sauce Labs Backpack'").click();
    await page.locator("id=add-to-cart").click();


})

test("Practice Locator with options", async ({ page }) => {
    await page.goto("https://saucedemo.com/");

    await page.locator(".form_group",{has : page.locator("input#user-name")}).locator("input").fill("standard_user");
    await page.locator(".form_group",{has : page.locator("input#password")}).locator("input").fill("secret_sauce");

    // await page.locator(".form_group",{has : page.locator("input#user-name")}).click();
    // await page.locator(".form_group",{has : page.locator("input#user-name")}).pressSequentially("standard_user");

    // await page.locator(".form_group",{hasNot : page.locator("input#user-name")}).click();
    // await page.locator(".form_group",{hasNot : page.locator("input#user-name")}).pressSequentially("secret_sauce");

    await page.locator("#login-button").click();

    // await page.locator("//a", {hasText : "Sauce Labs Backpack"}).click();
 
    await page.locator(".inventory_item_name", {hasNotText : /Sauce.*/ }).click();
})


test("Practice of getBy methods", async ({ page }) => {
    // await page.goto("https://demo.nopcommerce.com/login");
    // await page.getByLabel("Email:", { exact: true }).fill("testcodeautomate@gmail.com");
    // await page.getByPlaceholder("Search store").fill("laptop"); 
     
    // console.log(await page.getByText("New Customer").textContent())

    // await page.getByAltText("nopCommerce demo store").click();
    // await page.getByTitle("Show products in category Electronics").first().click();
    // await page.getByRole("button", { name: "search" }).click();

    await page.goto("https://saucedemo.com/");
    await page.getByTestId("username").fill("TestCodeAutomate")
    
})

