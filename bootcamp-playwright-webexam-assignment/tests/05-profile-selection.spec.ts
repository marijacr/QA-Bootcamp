import { test, expect } from '@playwright/test';

test('Select profile', async ({ page }) => {
 // use the authentication
  await page.getByRole('link', { name: 'Profile' }).click();
  await page.getByRole('button', { name: '💼 The Productivity Maximizer' }).click();
  await page.getByRole('heading', { name: 'Welcome, The Productivity' }).click();
  //assertion that the message is visible, getByRole('heading', { name: 'Welcome, The Productivity' }).isVisible()
  //
});

test('Profile Persistence', async ({ page }) => {
  await page.getByRole('link', { name: 'Profile' }).click();
  await page.getByRole('button', { name: '💼 The Productivity Maximizer' }).click();
  await page.getByRole('link', { name: 'Kitchen Appliances' }).click();
  await page.getByRole('link', { name: 'Fitness' }).click();
  await page.getByRole('link', { name: 'Search', exact: true }).click();
  await page.getByRole('link', { name: 'Profile' }).click();
  //check whether getByRole('heading', { name: 'Welcome, The Productivity' }).isVisible() is still visible after navigating to other pages
});

