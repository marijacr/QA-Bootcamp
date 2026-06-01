import { test, expect } from '@playwright/test';
import { get } from 'node:http';

/**
 * Exercise 3: POST Create Item
 *
 * Endpoint: POST /api/items   (with a JSON body)
 *
 * What to verify:
 *   - Status code is 201 (Created — NOT 200)
 *   - body.success is true
 *   - body.message is set
 *   - body.newItem has an id and matches the data we sent
 *   - Persistence: GET /api/items shows the new item in the list
 *   - Persistence: GET /api/items/{newId} returns it directly
 *
 * POST response shape:
 *   { "success": true, "message": "...", "newItem": { id, name, price, stock, category } }
 *
 * Important: clean up after yourself! DELETE the item you created in afterAll
 * so the test can run again without leaving leftover data behind.
 */

test.describe('Exercise 3 - POST create item', () => {
  // Capture the created ID so afterAll can delete it.
  let createdId: number | undefined;

  const newItem = {
    name: 'Bootcamp Widget',
    price: 29.99,
    stock: 10,
    category: 'Tools',
  };

  test('creates a new item and persists it', async ({ request }) => {
    // Worked example: send the POST and check the status code.
    const response = await request.post('/api/items', { data: newItem });
    expect(response.status()).toBe(201);

    // TODO: parse the response body
    const body = await response.json()

    // TODO: assert body.success is true
    expect(body.success).toBe(true)
    expect(body.message).toBeTruthy()

    // TODO: read the created item from body.newItem
    const item = body.newItem

    // TODO: assert it has an id
    expect(item).toBeDefined()
    expect(item.id).toBeDefined()

    // TODO: assert all the fields match what you sent
    expect(item.name).toBe(newItem.name)
    expect(item.price).toBe(newItem.price)
    expect(item.stock).toBe(newItem.stock)
    expect(item.category).toBe(newItem.category)

    // TODO: save the new id into `createdId` (so afterAll can clean up)


    // TODO: persistence check 1 — GET /api/items, find your item by id
    //       (hint: list.data.find(i => i.id === createdId))
    // TODO: persistence check 2 — GET /api/items/{createdId} and verify
    //       (note: GET single uses body.item, NOT body.newItem)
    createdId = item.id
    const getResponse = await request.get(`api/items/${createdId}`)
    expect(getResponse.status()).toBe(200)
    const getBody = await getResponse.json()

    expect(getBody.item.id).toBe(createdId)
    expect(getBody.item.name).toBe(newItem.name)
    expect(getBody.item.price).toBe(newItem.price)
    expect(getBody.item.stock).toBe(newItem.stock)
    expect(getBody.item.category).toBe(newItem.category)

  });

  // Clean up: delete the item we created so the test is repeatable.
  test.afterAll(async ({ request }) => {
    if (createdId !== undefined) {
      await request.delete(`/api/items/${createdId}`);
    }
  });
});
