import { test as base, expect, request as apiRequest } from '@playwright/test';

/**
 * BONUS: Sharing Authentication State with storageState
 *
 * The problem in Exercise 7: every test had to authenticate again. With Basic Auth
 * that's cheap, but with token-based auth (login -> get JWT -> use JWT) it's
 * expensive and slow if every test does it.
 *
 * The solution: authenticate ONCE, save the auth state, and reuse it across tests.
 *
 * For Basic Auth there's no separate login step - the credentials are sent on
 * every request - so we just create a pre-authenticated request context once
 * and reuse it. This pattern scales to token-based auth where you'd login once,
 * save the token, and attach it to every subsequent request.
 *
 * For real token-based APIs, the workflow looks like this:
 *   1. POST /login -> receive token
 *   2. Save the token to a JSON file
 *   3. In other tests, read the JSON file and attach the token as a header
 */

// Create a custom fixture: a pre-authenticated request context
const test = base.extend<{ authedRequest: Awaited<ReturnType<typeof apiRequest.newContext>> }>({
  authedRequest: async ({}, use) => {
    // For Basic Auth we just attach the header to every request via extraHTTPHeaders
    const auth = 'Basic ' + Buffer.from('bootcamp:test123').toString('base64');

    const ctx = await apiRequest.newContext({
      baseURL: 'http://localhost:3000',
      extraHTTPHeaders: {
        Authorization: auth,
      },
    });

    await use(ctx);

    await ctx.dispose();
  },
});

// test.describe('BONUS - Sharing authentication state', () => {
//   test('first authenticated call', async ({ authedRequest }) => {
//     const response = await authedRequest.get('/api/secure/items');
//     expect(response.status()).toBe(200);
//   });

//   test('second authenticated call - no re-login needed', async ({ authedRequest }) => {
//     const response = await authedRequest.get('/api/secure/items');
//     expect(response.status()).toBe(200);

//     const body = await response.json();
//     expect(body.authenticated_user).toBe('bootcamp');
//   });
// });
