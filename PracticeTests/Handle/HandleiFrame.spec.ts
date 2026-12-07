import {test} from "@playwright/test"

// test("Handle IFrame with Name", async({page}) => {
//     await page.goto("https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_form")
//     const w3Frame = page.frame("iframeResult")
//     await w3Frame.locator("#fname").fill("Test Code Automate")

// })

test("Handle IFrame with Ur;", async({page}) => {
    await page.goto("https://www.w3schools.com/html/html_iframe.asp")
 
})


// test("Handle IFrame with frame locator Method", async({page}) => {
//     await page.goto("https://www.w3schools.com/html/html_iframe.asp")
    
// })