import {test} from '@playwright/test'

test("Fill Press and PressSeq Practice", async({page}) =>{
    // await page.goto("https://ultimateqa.com/filling-out-fo...");
    // await page.locator('#et_pb_contact_name_0').fill("TestCodeAutomate")
    // await page.locator('#et_pb_contact_message_0').fill("Learn for brighter tomorrow")
    
    await page.goto("https://www.google.com/?hl=en")
    await page.locator("#ti6dpd").fill("Playwright")
    // await page.locator("#ti6dpd").pressSequentially("Playwright", {delay:1000})
    // await page.locator("#ti6dpd").press("ArrowDown+ArrowDown+ArrowDown")
    await page.locator("#ti6dpd").press("Enter")
    await page.locator("#ti6dpd").press("Backspace")
})

