import { test, expect } from '@playwright/test';

test('GET single car', async ({ request }) => {

    const responseCount = await request.get('/api/cars');
    expect(responseCount.status()).toBe(200);

    const responseCountBody = await responseCount.json();

    const carCount = responseCountBody.count;

    const ids = [1,2,3,4,5,6,7];
    for (const id of ids){

        const response = await request.get(`/api/cars/${id}`);
        expect(response.status()).toBe(200);

        const responseBody = await response.json();
        console.log(responseBody)


        //All fields present
        expect(responseBody.data.id).toEqual(id);
        expect(responseBody.data).toHaveProperty('make');
        expect(responseBody.data).toHaveProperty('model');
        expect(responseBody.data).toHaveProperty('year');
        expect(responseBody.data).toHaveProperty('dailyRate');
        expect(responseBody.data).toHaveProperty('mileage');
         expect(responseBody.data).toHaveProperty('available');

        //Type checks
        expect(typeof responseBody.data.id).toEqual('number');
        expect(typeof responseBody.data.make).toEqual('string');
        expect(typeof responseBody.data.model).toEqual('string');
        expect(typeof responseBody.data.year).toEqual('number');
        expect(typeof responseBody.data.dailyRate).toEqual('number');
        expect(typeof responseBody.data.mileage).toEqual('number');
        expect(typeof responseBody.data.available).toEqual('boolean');

        expect(responseBody.data.mileage).toBeGreaterThan(0);
        expect(responseBody.data.dailyRate).toBeGreaterThan(0);
        expect(responseBody.data.year).toBeGreaterThan(0);

    }  
});