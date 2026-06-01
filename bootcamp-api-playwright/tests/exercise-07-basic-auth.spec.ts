import { test, expect } from '@playwright/test';

/**
 * Exercise 7: Test Protected Endpoints (Basic Auth)
 *
 * Endpoint: GET /api/secure/items
 * Credentials: bootcamp / test123
 *
 * What to verify:
 *   - With valid credentials: status 200, body.success is true,
 *     body.authenticated_user is "bootcamp"
 *   - Without credentials: status 401
 *
 * How Basic Auth works:
 *   - Take "username:password"  →  e.g. "bootcamp:test123"
 *   - Base64 encode it          →  "Ym9vdGNhbXA6dGVzdDEyMw=="
 *   - Add "Basic " prefix       →  "Basic Ym9vdGNhbXA6dGVzdDEyMw=="
 *   - Send it as the Authorization header
 *
 * In Node.js, base64-encoding looks like:
 *   Buffer.from('bootcamp:test123').toString('base64')
 *
 * Reminder: Base64 is ENCODING, not encryption. Basic Auth is only safe over HTTPS.
 */

const username = 'bootcamp';
const password = 'test123';

// Build the Authorization header value.
const basicAuthHeader =
  'Basic ' + Buffer.from(`${username}:${password}`).toString('base64');

test.describe('Exercise 7 - Test Protected Endpoints', () => {
  test('returns data with valid credentials', async ({ request }) => {
    // Worked example: send the request with the Authorization header and check status.
    const response = await request.get('/api/secure/items', {
      headers: { Authorization: basicAuthHeader },
    });
    expect(response.status()).toBe(200);

    const body=await response.json();
    expect(body).toHaveProperty("success", true);
    expect(body.authenticated_user).toBe("bootcamp");
    expect(body).toBeDefined();
    expect(body.data).toBeDefined();

    // TODO: parse the response body
    // TODO: assert body.success is true
    // TODO: assert body.authenticated_user equals 'bootcamp'
    // TODO: assert the response contains some data payload
  });

  // Bonus negative test: what happens WITHOUT credentials?
  test('returns 401 without credentials', async ({ request }) => {
      const response = await request.get('/api/secure/items');
      expect(response.status()).toBe(401);
    // TODO: send GET /api/secure/items with NO headers (just the URL)
    // TODO: assert the status is 401
  });
});