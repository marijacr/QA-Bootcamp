import { test, expect } from '@playwright/test';

/**
 * Exercise 5: PATCH Partial Update
 *
 * Endpoint: PATCH /api/items/2   (change only the price)
 *
 * What to verify:
 *   - Status code is 200
 *   - body.success is true
 *   - body.item.price equals the new value (CHANGED field)
 *   - body.item.name, .stock, .category equal the original values (UNCHANGED)
 *   - Persistence: a follow-up GET shows the same state
 *
 * PATCH response shape (same as GET single and PUT):
 *   { "success": true, "message": "...", "item": { id, name, price, stock, category } }
 *
 * IMPORTANT: PATCH merges. Send ONLY the field you want to change.
 *
 * The interesting assertion: check that the OTHER fields didn't change.
 * That's what catches buggy PATCH implementations that overwrite everything.
 *
 * Cleanup: restore the original values so item 2 ends the test the way it started.
 */

const itemId = 2;

test.describe('Exercise 5 - PATCH partial update', () => {
  let originalItem:
  { name: string; price: number; stock: number; category: string }

  test.beforeAll(async ({ request }) => {
  // TODO: GET /api/items/{itemId} and capture the original values into `originalItem`
  const response = await request.get(`api/items/${itemId}`);
  const body = await response.json()
  originalItem = {
    name: body.item.name,
    price: body.item.price,
    stock: body.item.stock,
    category: body.item.category
  }
  });

  test('changes only the price, leaving other fields untouched', async ({ request }) => {
    const newPrice = 99.99;

    // Worked example: send the PATCH with ONLY the price (this is the whole point of PATCH)
    const response = await request.patch(`/api/items/${itemId}`, {
      data: { price: newPrice },
    });
    expect(response.status()).toBe(200);

    // TODO: parse the response body
    const patchBody = await response.json();
    // TODO: assert body.success is true
    expect(patchBody.success).toBe(true);
    expect(patchBody.message).toBeTruthy();
    // TODO: read body.item
    const updated = patchBody.item;
    // TODO: assert item.price equals newPrice (the CHANGED field)
    expect(updated.price).toBe(newPrice)
    // TODO: assert item.name, .stock, .category equal originalItem.* (the UNCHANGED fields)
    expect(updated.id).toBe(itemId)
    expect(updated.name).toBe(originalItem.name)
    expect(updated.stock).toBe(originalItem.stock)
    expect(updated.category).toBe(originalItem.category)
    // TODO: persistence — GET /api/items/{itemId} and verify the same things
    const afterResponse = await request.get(`api/items/${itemId}`);
    const after = (await afterResponse.json()).item

    expect(after.name).toBe(originalItem.name);
    expect(after.price).toBe(newPrice);
    expect(after.stock).toBe(originalItem.stock);
    expect(after.category).toBe(originalItem.category);
  });

  // Restore the original values with a PUT (sends the full original object back)
  test.afterAll(async ({ request }) => {
    if (originalItem) {
      await request.put(`/api/items/${itemId}`, { data: originalItem });
    }
  });
});
