import {test, expect} from "../fixtures/HookFixture";

test("Adding / Removing item to / from cart verification", async ({page, loginlogoutfixture}) => { 
    //adding
    await page.getByText("Sauce Labs Backpack").click();
    await page.locator('[data-test="#add-to-cart-sauce-labs-backpack"]').click();
    await page.locator("#shopping_cart_link").click();
    await expect(page.locator(".inventory_item_name")).toHaveText("Sauce Labs Backpack");
    await expect(page.locator('[data-testid="remove-sauce-labs-backpack"]')).toBeVisible();
    await page.locator('[data-testid="remove-sauce-labs-backpack"]').click();
})

test("Empty cart verification", async ({page, loginlogoutfixture}) => {
    await page.locator(".shopping_cart_link").click();
    await expect(page.locator('.inventory_item_name')).not.toBeVisible(); 
})
