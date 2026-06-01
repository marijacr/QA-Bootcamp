import { test, expect } from '@playwright/test';

/**
 * Exercise 6: DELETE Item
 *
 * Endpoint: DELETE /api/items/5
 *
 * What to verify:
 *   - Item 5 exists before deletion (GET /api/items/5 returns 200)
 *   - DELETE returns 200, success: true, message confirms the deletion
 *   - body.deletedItem is the item that was just deleted
 *   - After deletion, item 5 is gone from GET /api/items
 *
 * DELETE response shape:
 *   { "success": true, "message": "...", "deletedItem": { id, name, price, stock, category } }
 *
 * IMPORTANT: DELETE cannot be cleanly undone. Re-creating via POST would
 * assign a NEW id, not 5. There's no afterAll cleanup here — restart the
 * Playground app between full test-suite runs to restore the seed.
 *
 * This is the asymmetry of DELETE: every other verb has a counterpart, this one doesn't.
 */

const itemId = 5;

test('Exercise 6 - DELETE item 5', async ({ request }) => {
  // Capture the values BEFORE deleting, so we can compare them with what
  // the DELETE response says was deleted.
  const beforeResponse = await request.get(`/api/items/${itemId}`);
  expect(beforeResponse.status()).toBe(200);
  const original = (await beforeResponse.json()).item;

  // Worked example: send the DELETE and check the status.
  const response = await request.delete(`/api/items/${itemId}`);
  expect(response.status()).toBe(200);

  const body= await response.json();
  expect (body).toHaveProperty("success", true);
  const deletedItem=body.deletedItem;
  expect(deletedItem.id).toBe(itemId);
  expect(deletedItem).toMatchObject(original);

  const afterResposne =await request.get(`/api/items/${itemId}`);
  const body1=await afterResposne.json();
  const success=await body1.success;
  expect(afterResposne.status()).toBe(404);
  expect(success).toBeFalsy();
  expect(body1.item).toBeUndefined();

  const listResponse=await request.get(`api/items`);
  const lis =await listResponse.json();
  const stilThere=lis.data.find((i:{id:number})=>i.id==itemId);
  expect(stilThere).toBeUndefined();
  // TODO: parse the response body
  // TODO: assert body.success is true
  // TODO: read body.deletedItem
  // TODO: assert deletedItem.id is itemId
  // TODO: assert deletedItem.name, .price, .stock, .category match `original`
  // TODO: confirm the item is gone — GET /api/items, find by id, expect undefined
  //       (hint: list.data.find(i => i.id === itemId) — should be undefined)
});