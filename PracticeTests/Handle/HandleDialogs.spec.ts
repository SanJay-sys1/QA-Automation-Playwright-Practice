import {expect, test} from "@playwright/test"

// test("Handle ALert Dialogs", async({page}) => {
//     await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
//     page.on("dialog", dialog => {
//         expect(dialog.type()).toEqual("alert")
//         expect(dialog.message()).toEqual("I am a JS Alert")
//         dialog.accept()
//     })
//     await page.getByRole('button', { name: 'Click for JS Alert' }).click()
//     await expect(page.locator("#results")).toHaveText("You successfully clicked an alert")

// })


// test("Handle Confirm Dialogs", async({page}) => {
//     await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
//     page.on("dialog", dialog => {
//         expect(dialog.type()).toEqual("confirm")
//         expect(dialog.message()).toEqual("I am a JS Confirm")
//         dialog.dismiss()
//     })
//     await page.getByRole('button', { name: 'Click for JS Confirm' }).click()
// })

test("Handle prompt Dialogs", async({page}) => {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    page.on("dialog", dialog => {
        expect(dialog.type()).toEqual("prompt")
        expect(dialog.message()).toEqual("I am a JS prompt")
        // expect(dialog.defaultValue()).toEqual("Hello")
        // dialog.dismiss()
        dialog.accept("Hello World") 
    })
    await page.getByRole('button', { name: 'Click for JS Prompt' }).click()
})