import { Page, Locator, expect } from "@playwright/test";

export class ProductDetailPage {

    readonly page: Page;
    readonly product1: Locator;
    readonly product2: Locator;

    constructor(page: Page) {
      this.page = page
      this.product1 = page.getByRole('heading', { name: 'Variable Temperature Electric' });
      this.product2 = page.getByRole('heading', { name: 'Multi-Function Instant Pot - 8 Quart' });
    }

    async goToProfile(){
    await this.page.goto('/profile')
  }

  async assertProfilePage(){
    await expect(this.page.getByRole('heading', { name: 'Select Your Profile'})).toBeVisible();
  }

  async selectProfile() {
    const productivityMaximizerBtn = this.page.getByRole('button', { name: 'The Productivity Maximizer' });
    await productivityMaximizerBtn.click();
  }

  async assertProfileIsSelected(){
    await expect(this.page.getByRole('heading', { name: 'Welcome'})).toBeVisible();
    await expect(this.page.getByRole('button',{name:'Switch Profile'})).toBeVisible();
  }

  async goto(category: string): Promise<void> {
    await this.page.goto('/category/' + category)
    await this.page.waitForLoadState('networkidle')
  }

  async addProductToCart() {
    await this.product1.click();
    await this.page.locator('.btn-primary').click();
  }

  async assertProductIsAdded(){
    await expect(this.page.locator('.text-xs')).toBeVisible();
  }

}