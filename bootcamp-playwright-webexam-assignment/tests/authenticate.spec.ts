import { test, expect } from './fixtures/auth.fixture.ts'

test('Authentication test', async ({ authenticatePage }) => {
  await expect(authenticatePage.getByText('IBM iX STORE')).toBeVisible();
  //check if it was successfull login
});