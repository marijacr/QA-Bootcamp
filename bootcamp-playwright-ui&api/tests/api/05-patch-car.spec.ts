import { test, expect } from '@playwright/test';

let originalValue:object;
const id = 2;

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

test('PATCH partial update', async ({ request }) => {

  
    const response = await request.patch(`/api/cars/${id}`,{
        data:{
            "model": "Patched Model"
        }
    });

    expect(response.status()).toBe(200);
    const responseBody = await response.json()

    //changed data
    expect(responseBody.data.model).toEqual('Patched Model');

    // original data
    const afterPatchResponse = await request.get(`/api/cars/${id}`);
    expect(afterPatchResponse.status()).toBe(200);
    const afterPatchResponseBody = await afterPatchResponse.json();
    expect(afterPatchResponseBody.data.make).toEqual(responseBody.data.make);
    expect(afterPatchResponseBody.data.year).toEqual(responseBody.data.year);
    expect(afterPatchResponseBody.data.dailyRate).toEqual(responseBody.data.dailyRate);
    expect(afterPatchResponseBody.data.mileage).toEqual(responseBody.data.mileage);
    expect(afterPatchResponseBody.data.available).toEqual(responseBody.data.available);
    
});


test.afterAll(async ({ request }) => {
  const response = await request.patch(`/api/cars/${id}`,{
    data:
        originalValue
  })
  expect(response.status()).toEqual(200)


});