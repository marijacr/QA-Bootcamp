import { test, expect } from '@playwright/test';

/**
 * Exercise 8: Find the Status Code Bug
 *
 * Endpoint: GET /api/buggy/items/999   (an item that does not exist)
 *
 * The exercise: discover that the buggy endpoint returns the WRONG status code
 * for missing items. The CORRECT behavior would be 404 Not Found.
 *
 * Cross-check first:
 *   - GET /api/items/999 (the non-buggy endpoint) should return 404
 *   - GET /api/buggy/items/999 returns... something else (this is the bug)
 *
 * Approach:
 *   1. Write a test that asserts the CORRECT behavior on the BUGGY endpoint.
 *   2. That test will fail. Mark it with `test.fail()` to document the known bug:
 *
 *        test('buggy endpoint should return 404', async ({ request }) => {
 *          test.fail(true, 'Bug: returns 200 instead of 404 for missing items');
 *          // ... your assertions
 *        });
 *
 *   3. When the bug is fixed, the test will start passing — Playwright will
 *      alert you that "this was supposed to fail but didn't." That's your cue
 *      to remove `.fail()` and treat it as a normal regression test.
 *
 * Tests are documentation. test.fail() = "this is a known bug; alert me when fixed."
 */

test.describe('Exercise 8 - Status code bug', () => {
  // Worked example: cross-check that the non-buggy endpoint behaves correctly.
  test('non-buggy endpoint returns 404 for missing item', async ({ request }) => {
    const response = await request.get('/api/items/999');
    expect(response.status()).toBe(404);
    
  });
  test("buggy endpoint should return 404 for missing items",async({request})=>{
      test.fail(true, "Bug: bug returns 200 instead of 404 for missing items");
      const response = await request.get('/api/buggy/items/999');
      const status=response.status();
      expect(status).toBe(404);
    });

    test("buggy endpoint actually returns 200",async({request})=>{
      const response = await request.get('/api/buggy/items/999');
      const status=response.status();
      expect(status).toBe(200);
    });

  // TODO: test that the BUGGY endpoint SHOULD return 404 (it currently doesn't)
  //       Use test.fail(true, 'Bug: ...') to mark it as expected-to-fail.

  // TODO: also write a test that documents the ACTUAL current behavior.
  //       Send GET /api/buggy/items/999 and assert whatever status it actually
  //       returns. This serves as documentation of "what the bug looks like today."
});