import { test, expect } from '@playwright/test';

/**
 * Exercise 1: GET All Items
 *
 * Endpoint: GET /api/items
 *
 * What to verify:
 *   - Status code is 200
 *   - Response has fields: success, count, data
 *   - success is true
 *   - data is an array of length 5
 *   - Each item has: id, name, price, stock, category
 *
 * The response shape looks like this:
 *   { "success": true, "count": 5, "data": [ { id, name, price, stock, category }, ... ] }
 */

test('Exercise 1 - GET all items', async ({ request }) => {
  // Worked example: send the request and check the status code.
  const response = await request.get('/api/items');
  expect(response.status()).toBe(200);

  const body = await response.json()

  // TODO: parse the response body with `await response.json()`
  // TODO: assert body.success is true
  expect(body).toHaveProperty('success',true)
  //expect(body).toBeTruthy
  // TODO: assert body.count is 5
  expect(body).toHaveProperty('count')
  expect(body.count).toBe(5)
  
  expect(body).toHaveProperty('data')
  // TODO: assert body.data is an array (hint: Array.isArray)
  expect(Array.isArray(body.data)).toBe(true)

  // TODO: assert body.data has length 5
  // TODO: loop through body.data and check each item has id, name, price, stock, category
  for (const item of body.data){

    expect(item).toHaveProperty('id')
    expect(item).toHaveProperty('name')
    expect(item).toHaveProperty('price')
    expect(item).toHaveProperty('stock')
    expect(item).toHaveProperty('category')

    expect(typeof item.id).toBe('number')
    expect(typeof item.name).toBe('string')
    expect(typeof item.price).toBe('number')
    expect(typeof item.stock).toBe('number')
    expect(typeof item.category).toBe('string')

    expect(item.price).toBeGreaterThan(0)
    expect(item.stock).toBeGreaterThanOrEqual(0)

  }


  //       also - it could be checked type & value sanity
});
