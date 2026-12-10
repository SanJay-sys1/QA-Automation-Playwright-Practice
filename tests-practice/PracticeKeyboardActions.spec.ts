
import { test, expect } from "@playwright/test";

test("Practice Keyboard Actions", async ({ page }) => {

    await page.goto("https://testpages.eviltester.com/pages/forms/html-form/");

    // Locate Comments textarea
    const commentTextArea = page.locator('textarea[name="comments"]');

    // Select all text
    await commentTextArea.press("Meta+A");

    // Delete selected text
    await commentTextArea.press("Backspace");

    // Type text
    await commentTextArea.pressSequentially("a+B+c");

    // Select all text
    await commentTextArea.press("Meta+A");

    // Cut selected text
    await commentTextArea.press("Meta+X");

    // Locate username field
    const username = page.locator('input[name="username"]');

    // Paste copied text
    await username.press("Meta+V");

    // Type Z
    await username.press("Z");

    // Scroll down
    await page.keyboard.press("PageDown");

    // Scroll up
    await page.keyboard.press("PageUp");

});
