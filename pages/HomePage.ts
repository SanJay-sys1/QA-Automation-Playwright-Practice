import {Page, Locator} from "@playwright/test";

export class HomePage{
    readonly page: Page;
    readonly homePageTitle: Locator;
    readonly addCartButton: Locator;
    readonly removeButton: Locator;
    readonly cartIcon: Locator;
    
    constructor(page: Page){
        this.page = page;
        this.homePageTitle = page.getByText("Swag Labs");
        this.addCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.removeButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
        this.cartIcon = page.locator("id=shopping_cart_container");
    }
    async backPackAddToCart(){
        await this.addCartButton.click();
        this.cartIcon
    }
    async gotoCartPage(){
        await this.cartIcon.click();
    }
    async backPackRemoveFromCart(){
        await this.removeButton.click();
    }
}