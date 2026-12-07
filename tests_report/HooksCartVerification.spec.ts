import {test, expect, Page } from "@playwright/test"

// test.beforeEach(async({page}) =>{
//     //Login
//     await page.goto("https://www.saucedemo.com/")
//     await page.locator('[data-test="username"]').fill("standard_user")
//     await page.locator('[data-test="password"]').fill("secret_sauce")
//     await page.locator('[data-test="login-button"]').click()
// })

// test.afterEach(async({page}) =>{
//     //Logout
//     await page.getByRole('button', {name: "Open Menu"}).click()
//     await page.getByRole('button', {name: "Logout"}).click()

// })

// test("Adding item to Cart Verification", async({page}) => {
//     await page.getByText("Sauce Labs Backpack").click()
//     await page.locator('[date-test= "add-to-cart-sauce-labs-backpack"]').click()
//     await page.locator(".shopping_cart_link").click()
//     await expect(page.getByRole('link', {name: 'Sauce Labs Backpack'})).toHaveText("Sauce Labs Backpack")
//     await expect(page.locator('[date-test= "remove-sauce-labs-backpack"]')).toBeVisible()
//     await page.locator(".shopping_cart_link").click()
//     await page.locator('[date-test= "remove-sauce-labs-backpack"]').click()
//     await expect(page.getByRole('link', {name: 'Sauce Labs Backpack'})).not.toBeVisible()
// })

// test("Empty Cart Verification", async({page}) => {
//     await page.locator(".shopping_cart_link").click()
//     await expect(page.locator(".inventory_item-name")).not.toBeVisible()
// })

let page:Page;

test.beforeAll(async({browser}) =>{
    //Login
    page= await browser.newPage();
    await page.goto("https://www.saucedemo.com/")
    await page.locator('[data-test="username"]').fill("standard_user")
    await page.locator('[data-test="password"]').fill("secret_sauce")
    await page.locator('[data-test="login-button"]').click()
})

test.afterAll(async({}) =>{
    //Logout
    await page.getByRole('button', {name: "Open Menu"}).click()
    await page.getByRole('button', {name: "Logout"}).click()

})

test("Adding item to Cart Verification", async({}) => {
    await page.getByText("Sauce Labs Backpack").click()
    await page.locator('[date-test= "add-to-cart-sauce-labs-backpack"]').click()
    await page.locator(".shopping_cart_link").click()
    await expect(page.getByRole('link', {name: 'Sauce Labs Backpack'})).toHaveText("Sauce Labs Backpack")
    await expect(page.locator('[date-test= "remove-sauce-labs-backpack"]')).toBeVisible()
    await page.locator(".shopping_cart_link").click()
    await page.locator('[date-test= "remove-sauce-labs-backpack"]').click()
    await expect(page.getByRole('link', {name: 'Sauce Labs Backpack'})).not.toBeVisible()
})

test("Empty Cart Verification", async({}) => {
    await page.locator(".shopping_cart_link").click()
    await expect(page.locator(".inventory_item-name")).not.toBeVisible()
})