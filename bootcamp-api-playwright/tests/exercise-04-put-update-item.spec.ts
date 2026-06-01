import { test, expect } from '@playwright/test';

/**
 * Exercise 4: PUT Full Update
 *
 * Endpoint: PUT /api/items/1   (full replacement of an existing item)
 *
 * What to verify:
 *   - Capture original values BEFORE the update (we'll need them to restore)
 *   - Status code is 200 (NOT 201 — we updated, not created)
 *   - body.success is true
 *   - body.item shows the new values
 *   - Persistence: a follow-up GET returns the updated values
 *
 * PUT response shape (same as GET single):
 *   { "success": true, "message": "...", "item": { id, name, price, stock, category } }
 *
 * IMPORTANT: PUT replaces the WHOLE resource. Send all fields, not just the
 * ones you want to change.
 *
 * Cleanup: after the test, restore the original values with another PUT so
 * item 1 ends the test the way it started.
 */

const itemId = 1;

test.describe('Exercise 4 - PUT full update', () => {
  // Capture the original values in beforeAll so we can restore them in afterAll.
  let originalItem:
    | { name: string; price: number; stock: number; category: string }
    | undefined;

  test.beforeAll(async ({ request }) => {

    const response = await request.get(`/api/items/${itemId}`);
    // TODO: GET /api/items/{itemId}
    // TODO: parse the body and save name/price/stock/category into `originalItem`
    //       (hint: const body = await response.json(); originalItem = { name: body.item.name, ... })
    const body = await response.json()

    originalItem = { 
      name: body.item.name,
      price: body.item.price,
      stock: body.item.stock,
      category: body.item.category 
    }

  });

  test('fully replaces item 1 with PUT', async ({ request }) => {
    const updatedData = {
      name: 'Fully Updated Item',
      price: 99.99,
      stock: 20,
      category: 'Premium',
    };

    // Worked example: send the PUT and check the status code.
    const response = await request.put(`/api/items/${itemId}`, { data: updatedData });
    expect(response.status()).toBe(200);

    // TODO: parse the response body
    const putBody = await response.json()

    // TODO: assert body.success is true
    expect(putBody.success).toBe(true)
    expect(putBody.message).toBeTruthy()

    const updated = putBody.item

    // TODO: read body.item — assert each field matches updatedData
    expect(updated.name).toBe(updatedData.name)
    expect(updated.price).toBe(updatedData.price)
    expect(updated.stock).toBe(updatedData.stock)
    expect(updated.category).toBe(updatedData.category)
    expect(updated.id).toBe(itemId)

    expect(updated).toMatchObject(updatedData)

    const afterResponse = await request.get(`api/items/${itemId}`)
    const after = (await afterResponse.json()).item

    expect(after.name).toBe(updatedData.name)
    expect(after.price).toBe(updatedData.price)
    expect(after.stock).toBe(updatedData.stock)
    expect(after.category).toBe(updatedData.category)

    // TODO: assert body.item.id is still itemId (PUT doesn't change identity)

    // TODO: persistence — GET /api/items/{itemId} and confirm the new values
    //       (hint: expect(after).toMatchObject(updatedData))

  });

  // Restore the original values so item 1 ends the test the way it started.
  test.afterAll(async ({ request }) => {
    if (originalItem) {
      await request.put(`/api/items/${itemId}`, { data: originalItem });
    }
  });
});
