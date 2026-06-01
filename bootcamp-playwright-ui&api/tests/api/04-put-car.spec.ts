import { test, expect } from '@playwright/test';

let originalValue:object;
const id = 1;

test.beforeAll(async ({ request }) => {
  const response = await request.get(`/api/cars/${id}`)
  expect(response.status()).toEqual(200)

  const responseBody = await response.json()
  originalValue = {
        "make": responseBody.data.make,
        "model": responseBody.data.model,
        "year": responseBody.data.year,
        "dailyRate": responseBody.data.dailyRate,
        "mileage": responseBody.data.mileage,
        "available": responseBody.data.available
    }

})


test('PUT full update car', async ({ request }) => {
const response = await request.put(`/api/cars/${id}`,{
    data:{
        "make": "put update",
        "model": "put update",
        "year": 2021,
        "dailyRate": 49,
        "mileage": 25555,
        "available": false
        }
    });

    expect(response.status()).toEqual(200)
    const responseBody = await response.json()

    const confirmChangesResponse = await request.get(`/api/cars/${id}`);
    const confirmChangesResponseBody = await confirmChangesResponse.json();

    expect(confirmChangesResponseBody.data.make).toEqual('put update');
    expect(confirmChangesResponseBody.data.model).toEqual('put update');
    expect(confirmChangesResponseBody.data.year).toEqual(2021);
    expect(confirmChangesResponseBody.data.dailyRate).toEqual(49);
    expect(confirmChangesResponseBody.data.mileage).toEqual(25555);
    expect(confirmChangesResponseBody.data.available).toEqual(false);

});


test.afterAll(async ({ request }) => {
  const response = await request.put(`/api/cars/${id}`,{
    data:
        originalValue
  })
  expect(response.status()).toEqual(200);
})