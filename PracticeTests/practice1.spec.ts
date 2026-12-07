import {chromium, test} from  '@playwright/test';

test("test1", async({page}) => {
    // const browser = await chromium.launch();
    // const context = await browser.newContext();
    // const page = await context.newPage();

    await page.goto("https://www.google.com/?hl=en")
    await page.getByLabel("Google apps").click()

    console.log("test1")
}) 

test("test2", () => {
    console.log("test2")
})