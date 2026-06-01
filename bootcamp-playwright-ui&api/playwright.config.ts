import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration for the final exam.
 *
 * Two projects:
 *   - ui   → browser-based tests against the internal webpage
 *   - api  → HTTP-only tests against the Playground API (cars endpoint)
 *
 * Run all:                npm test
 * Run only UI:            npm run test:ui
 * Run only API:           npm run test:api
 * Run UI in headed mode:  npm run test:ui:headed
 */

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['html'], ['list']],
  workers: 1,

  projects: [
    {
      name: 'ui',
      testDir: './tests/ui',
      testMatch: /.*\.spec\.ts$/,
      timeout: 120000,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://agentic-commerce-chi.vercel.app',      
        trace: 'retain-on-failure',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        actionTimeout: 20000,
      },
    },
    {
      name: 'api',
      testDir: './tests/api',
      testMatch: /.*\.spec\.ts$/,
      use: {
        baseURL: 'http://localhost:3000',
        extraHTTPHeaders: {
          'Accept': 'application/json',
        },
      },
    },
  ],
});
