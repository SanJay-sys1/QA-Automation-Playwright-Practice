import {expect, test} from "@playwright/test";

// test("Handle New Page", async({context}) =>{
//     const page =await context.newPage()
//     await page.goto("https://testpages.eviltester.com/styled/windows-test.html")
//     const pagePromise = context.waitForEvent("page")
//     await page.locator("id=gobasicajax").click()
//     const newPage = await pagePromise
//     await newPage.locator("id=window-name-button").click()

// })

test("Handle New Page", async({context}) =>{
    const page =await context.newPage()
    await page.goto("https://demoqa.com/browser-windows")
    const pagePromise = context.waitForEvent("page")
    await page.locator("id=tabButton").click()
     await page.locator("id=messageWindowButton").click()
})