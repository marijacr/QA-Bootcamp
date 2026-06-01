import { test, expect } from '@playwright/test';

test('Example test', async ({ page }) => {

  await page.goto('/');
  await expect(page).toHaveTitle("Authentication Required");
  
});

