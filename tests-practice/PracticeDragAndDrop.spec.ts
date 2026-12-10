import {test, expect} from "@playwright/test"

test("Prasctice Mouse Hover Action", async ({page}) => {
    await page.goto("https://demoqa.com/droppable")
    // await page.getByRole('tabpanel', { name: 'Simple' }).getByText('Drag Me', {exact: true}).hover()
    // await page.mouse.down();
    // await page.getByRole('tabpanel', { name: 'Simple' }).locator('#droppable').hover()
    // await page.mouse.up();
    // await expect(page.getByRole('tabpanel', { name: 'Simple' }).locator('#droppable')).toHaveText("Dropped!")

    // await page.getByRole('tabpanel', { name: 'Simple' }).getByText('Drag Me', {exact: true}).dragTo(page.getByRole('tabpanel', { name: 'Simple' }).locator('#droppable'),{
    //     sourcePosition:{x:0, y:0},
    //     targetPosition:{x:149.9, y:149.9}
    // })



})

