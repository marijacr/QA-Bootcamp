import { test, expect } from '@playwright/test';


test('DELETE car', async ({ request }) => {

    const id = 5;

    const carResponse = await request.get(`/api/cars/${id}`);
    expect(carResponse.status()).toBe(200);
    const carResponseBody = await carResponse.json()
  

    const response = await request.delete(`/api/cars/${id}`);
    expect(response.status()).toBe(200);
    const responseBody = await response.json()

    //verify the response contains the deleted resource
    expect(responseBody.data).toEqual(carResponseBody.data);

    expect(responseBody.success).toBe(true);
    expect(responseBody.message).toContain('Car deleted successfully');

    const afterResponse = await request.get(`/api/cars/${id}`);
    expect(afterResponse.status()).toBe(404);

});

