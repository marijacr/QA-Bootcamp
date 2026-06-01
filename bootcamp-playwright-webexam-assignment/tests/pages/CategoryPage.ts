import { Page, Locator, expect } from '@playwright/test';

export class CategoryPage {
    readonly navLink: Locator;
    readonly categoryTitle: Locator;
    readonly product : Locator;

    constructor (private page : Page){
        this.navLink = page.getByRole('navigation');
        this.categoryTitle = page.getByRole('heading');//more elements by the same heading
        this.product = page.locator('.group.animate-scale-in')
    }

    async goto(category: string){
        await this.navLink.getByRole('link', { name: category, exact: true}).click();
    }

    async getCategoryTitle(){
        return await this.categoryTitle.textContent();
    }

    async getProductCount(){
        return await this.product.count();
    }

}