import {test} from '@playwright/test';

test("Get Data from CSV", async ({page}) => {
    await page.goto("https://demoqa.com/automation-practice-form");
    await page.getByPlaceholder('First Name').fill("Test");
    await page.getByPlaceholder('Last Name').fill("Data");

})