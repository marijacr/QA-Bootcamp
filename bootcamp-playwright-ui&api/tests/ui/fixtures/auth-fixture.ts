import { test as base, expect, Page } from '@playwright/test';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';

type MyFixtures = {
    authenticatedPage: Page;
};

export const test = base.extend<MyFixtures>({
    authenticatedPage: async ({ page }, use) => {
    await page.goto('/');

    await expect(page).toHaveTitle("Authentication Required");

    const passwordInput = page.getByRole('textbox', { name: 'Enter visitor password'})
    await passwordInput.fill('AI-First-DXP')

    const submitButton = page.getByText('Unlock')
    await submitButton.click()
      
    await expect(page).toHaveTitle('IBM iX AI-First Storefront')

    await use(page);
  }
});

export { expect } from '@playwright/test';
