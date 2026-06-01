import { test as base, expect as baseExpect, Page } from '@playwright/test';

type MyFixtures = {
  authenticatePage: Page;
};

export const test = base.extend<MyFixtures>({
  authenticatePage: async ({ page }, use) => {
    await page.goto("/");
    await page.getByRole('textbox', { name: 'Enter visitor password' }).click();
    await page.getByRole('textbox', { name: 'Enter visitor password' }).fill('AI-First-DXP');
    await page.getByRole('button', { name: 'Unlock' }).click();
    
    await use(page);
  },

})

export { expect } from '@playwright/test';