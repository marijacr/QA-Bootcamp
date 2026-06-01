import { test, expect } from '@playwright/test';

test('Reset Playground state to seed defaults', async ({ request }) => {
  const response = await request.post('/api/reset');
  expect(response.status()).toBe(200);
});