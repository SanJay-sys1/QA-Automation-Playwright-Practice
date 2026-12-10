// import { test } from '@playwright/test';
// import fs from 'fs';
// import { parse } from 'csv-parse/sync';

// const records = parse(fs.readFileSync('TestData/testdata.csv'), {
//     columns: true,
//     skip_empty_lines: true
// });

// // records.forEach((record) => {
// //     test(`Get Data from CSV - ${record.Id}`, async ({ page }) => {

// //         console.log(record);

// //         await page.goto('https://demoqa.com/automation-practice-form');

// //         await page.getByPlaceholder('First Name').fill(record.FirstName);
// //         await page.getByPlaceholder('Last Name').fill(record.LastName);

// //     });
// // });

// for (const record of records) {
//     test(`Get Data from CSV - ${record.Id}`, async ({ page }) => {
//         await page.goto('https://demoqa.com/automation-practice-form');
//         await page.getByPlaceholder('First Name').fill(record.FirstName);
//         await page.getByPlaceholder('Last Name').fill(record.LastName);

//     });
// }