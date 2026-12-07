import {test, expect} from '@playwright/test'

test("Assertion practice", async ({page}) => {

    //auto retrying assertion
    await page.goto("https://saucedemo.com/")
    await expect(page.locator('[data-test="login-button"]')).toHaveCount(1)
    await expect(page.locator('[data-test="login-button"]')).toBeEnabled()
    // await expect(page.locator('[data-test="login-button"]')).toBeDisabled()
    // await expect(page.locator('[data-test="login-button"]')).toBeVisible()
    // await expect(page.locator('[data-test="login-button"]')).toBeHidden()
    await expect(page.locator('[data-test="login-button"]')).toHaveText("Login")
    await expect(page.locator('[data-test="login-button"]')).toHaveAttribute("name", "login-button")
    await expect(page.locator('[data-test="login-button"]')).toHaveId("login-button")
    await expect(page).toHaveURL("https://www.saucedemo.com/")
    await expect(page).toHaveTitle("Swag Labs")

    //expect(5).toBe(4) non retry assertion

    await expect(page).not.toHaveTitle("Google")
    // await expect(page, "Error message").not.toHaveTitle("Swag Labs")
    





})