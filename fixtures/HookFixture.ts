// import {test as baseTest} from "@playwright/test"

//  type HookFixture = {
//     loginlogoutfixture: any;
// }

// export const test = baseTest.extend<HookFixture>({
//     loginlogoutfixture: async ({page}, use) => {
//       const loginlogoutfixture = undefined;
//       //Login
//       await page.goto("https://www.saucedemo.com/");
//       await page.locator("#user-name").fill("standard_user");
//       await page.locator("#password").fill("secret_sauce");
//       await page.locator("#login-button").click();

//       await use(loginlogoutfixture);

//       //Logout
//       await page.locator("#react-burger-menu-btn").click();
//       await page.locator("#logout_sidebar_link").click();
//     } 
// })  

// export {expect} from "@playwright/test"