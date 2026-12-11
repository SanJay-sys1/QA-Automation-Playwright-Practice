import {test} from "@playwright/test"

// test("Practice File Upload", async({page}) => {
//     await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php")
//     // await page.getByRole('button', { name: 'Choose File' }).setInputFiles('/Users/apple/Downloads/Playwright/to-upload/file1.txt')
//     await page.getByRole('button', { name: 'Choose File' }).setInputFiles(["to-upload/file1.txt", "to-upload/file2.txt"])
//      await page.getByRole('button', { name: 'Choose File' }).setInputFiles([])

// })

// test("Practice File Uplaod 2", async({page}) => {
//     await page.goto("https://the-internet.herokuapp.com/upload")
//     const choose = page.waitForEvent("filechooser")
//     await page.locator('#drag-drop-upload').click()
//     const fileChooser = await choose;
//     await fileChooser.setFiles("/Users/apple/Downloads/Playwright/to-upload/file2.txt")

// })