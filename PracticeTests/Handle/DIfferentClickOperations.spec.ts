import {expect, test} from '@playwright/test'


// test("Different Click Opreartions", async ({page}) => {
//     await page.goto("https://staging.engineer.ai/home")
//     await page.getByRole('button', {name : "Choose a base"}).click()
//     await page.getByText('Actually Ill browse this ').click()
//     await page.waitForTimeout(1000)
//     await page.getByRole('button', {name: 'o Custom Template'}).dispatchEvent("click")

//     // await page.goto("https://the-internet.herokuapp.com/add_remove_elements/")
//     // await page.getByRole('button', { name: 'Add Element' }).dblclick()

//     // await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html")
//     // // await page.getByText('right click me', { exact: true }).click({button: 'right'})
//     // await page.getByRole('heading', { name: 'Example code: Simple Context' }).click({button: 'right'})

// })


// test("Handle radio button", async ({page}) => {
//     await page.goto("https://artoftesting.com/samplesiteforselenium")
//     const maleRadio = page.locator('#male')
//     await maleRadio.check()
//     await expect(maleRadio).toBeChecked()
//     await page.locator('#female').check()
//     await expect(maleRadio).not.toBeChecked()
  
// })


// test("Handle CheckBox", async ({page}) => {
//     await page.goto("https://artoftesting.com/samplesiteforselenium")
//     await page.locator(".Automation").check()
//     await expect(page.locator(".Automation")).toBeChecked()
//     await page.locator(".Performance").check()
//     await page.locator(".Performance").uncheck()
//     await expect(page.locator(".Performance")).not.toBeChecked() 

//     if(await page.locator(".Automation").isChecked()){
//         console.log("Element was checked ")
//         page.locator(".Automation").uncheck()
//     }
// })



// test("Handle Select Dropdown with value and visible text", async({page}) =>{
//     await page.goto("https://artoftesting.com/samplesiteforselenium")
//     // await page.locator('#testingDropdown').selectOption("Manual") 
//     // await page.locator('#testingDropdown').selectOption({label:"Database Testing"})
//     await page.locator('#testingDropdown').selectOption({index:3})

// })

// test("Handle Select Dropdown with Label", async({page}) =>{
//     await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml_option_label")
//     // await page.locator('iframe[name="iframeResult"]').contentFrame().getByLabel('Choose a car:').selectOption("Mercedes")
//     await page.locator('iframe[name="iframeResult"]').contentFrame().getByLabel('Choose a car:').selectOption({label:"Audi"})
// })


test("Handle Mutli Select Dropdown", async({page}) =>{
    await page.goto("https://demoqa.com/select-menu")
    // await page.locator("#cars").selectOption(["Opel"])
    await page.locator("#cars").selectOption(["Opel", "Volvo", "Audi"])

})