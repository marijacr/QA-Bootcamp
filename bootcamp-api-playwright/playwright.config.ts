import { defineConfig } from '@playwright/test';

/**
 * Playwright configuration for the API testing bootcamp.
 *
 * - `baseURL` lets tests use relative paths like `/api/items`.
 * - No `projects` array and no browser config — we don't launch a browser
 *   for these tests. We only use Playwright's `request` fixture.
 *
 * Make sure the Playground app is running at http://localhost:3000 before
 * you run the tests.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['html'], ['list']],
  use: {
    baseURL: 'http://localhost:3000',
    extraHTTPHeaders: {
      'Accept': 'application/json',
    },
  },
});
