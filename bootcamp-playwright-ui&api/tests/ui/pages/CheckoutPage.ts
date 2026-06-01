import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;

  readonly addressBtn: Locator;
  readonly shippingMethod: Locator;
  readonly paymentMethod: Locator;
  readonly confirmOrder: Locator;

  constructor(page: Page) {
    this.page = page;

    this.addressBtn = page.getByRole('button', { name: '123 Demo Street San Francisco' }).first();
    this.shippingMethod = page.getByRole('button', { name: 'Standard US' });
    this.paymentMethod = page.getByRole('button', { name: 'Credit/Debit Card' });
    this.confirmOrder = page.getByRole('button', { name: 'Confirm and Place Order' });
  }

  async proceedToCheckout() {
    const cartButton = this.page.getByRole('link', { name: 'Shopping Cart' });
    await cartButton.click();
    await this.page.getByRole('link', { name: 'Proceed to Checkout' }).click();
  }

  async fillInCheckoutInfo(){
    await this.addressBtn.waitFor({ state: 'visible', timeout: 30000 });
    await this.shippingMethod.click();
    await this.paymentMethod.click();
    await this.confirmOrder.click();
  }

  async assertCheckoutSuccess() {
    await expect(this.page.getByRole('heading', { name: 'Order Confirmed!' }))
    .toBeVisible();
  }

  async assertErrorDisplayed(){
    await expect(this.page.getByRole('heading', { name: 'Checkout Error' }))
    .toBeVisible();
  }
  
}
