import { test, expect } from '@playwright/test';

/**
 * Exercise 2: GET Single Item
 *
 * Endpoint: GET /api/items/{id}   (run for IDs 1, 2, 3, 4, 5)
 *
 * What to verify (for each ID):
 *   - Status code is 200
 *   - body.success is true
 *   - body.item.id matches the requested ID
 *   - All fields present: id, name, price, stock, category
 *   - Types are correct: id/price/stock are numbers, name/category are strings
 *   - price > 0, stock >= 0
 *
 * Single-item response shape:
 *   { "success": true, "item": { id, name, price, stock, category } }
 *
 * Hint: a `for` loop generating tests is cleaner than five copy-pasted tests.
 */

const itemIds = [1, 2, 3, 4, 5];

test.describe('Exercise 2 - GET single item', () => {
 
  for (const id of itemIds) {

    test(`returns valid item for id=${id}`, async ({ request }) => {

      const response = await request.get(`/api/items/${id}`);
      expect(response.status()).toBe(200);

      // TODO: parse body with `await response.json()`
      const body = await response.json()
      // TODO: assert body.success is true
      expect(body.success).toBeTruthy
      // TODO: read the item: const item = body.item
      const item = body.item

      // TODO: assert item.id matches the requested ID
      //expect(item.id)
      expect(item.id).toBe(id)

      // TODO: type checks: typeof item.price === 'number', etc.
      //       (hint: expect(typeof item.price).toBe('number'))
      expect(typeof item.price).toBe('number')

      // TODO: value checks: item.price > 0, item.stock >= 0
      //       (hint: expect(item.price).toBeGreaterThan(0))

      expect(item.price).toBeGreaterThan(0)
      expect(item.stock).toBeGreaterThanOrEqual(0)

    });

  } 

});
