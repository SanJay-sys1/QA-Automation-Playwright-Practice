import {test, expect} from "@playwright/test"

test("Visual Testing Verification", async({page}) => {
    await page.goto("https://the-internet.herokuapp.com/tables")
    // await expect(page).toHaveScreenshot("FullNamePractice.png", {fullPage: true})
    await expect(page).toHaveScreenshot("MaxDiffPixelPractice.png", {maxDiffPixels:500})
    await expect(page).toHaveScreenshot("MaxDiffPixelRatioPractice.png", {maxDiffPixelRatio:0.60})
    await expect(page).toHaveScreenshot("MaskPage1.png", {mask:[page.locator("//table[@id='table1']//tbody//tr//td[4] ")]})
})


test("Visual Testing - Iframe Hiding Verification", async ({ page }) => {
    await page.goto("https://demoqa.com/forms");
    await expect(page).toHaveScreenshot("iframeHiding.png", { stylePath:"tests/screenshot.css"});

});


test("Non Image Screenshot", async ({ page }) => {
    await page.goto("https://playwright.dev/");
    const headingText = await page.locator(".hero--primary").textContent();
    expect(headingText).toMatchSnapshot("HeadingSnapshot.txt");

});
