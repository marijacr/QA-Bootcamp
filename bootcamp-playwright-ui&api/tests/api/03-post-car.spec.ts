import { test, expect } from '@playwright/test';

const newlyAddedId = 8;
test('POST create car', async ({ request }) => {

  const ids = [1,2,3,4,5,6,7];
  
  const carCountResponse = await request.get('/api/cars')
  const carResponse = await carCountResponse.json()

  const carCount = carResponse.count;
  
  const response = await request.post('/api/cars',{
    data:{
      "make": "test",
      "model": "test",
      "year": 2020,
      "dailyRate": 35,
      "mileage": 20000,
      "available": true
      }
    })

  const responseBody = await response.json();
  const newCarId = responseBody.data.id;

  expect(response.status()).toBe(201);
  expect(responseBody.success).toBeTruthy();
  expect(responseBody.message).toBeTruthy();
  expect(responseBody.data).toHaveProperty('id');
  expect(responseBody.data).toHaveProperty('make');
  expect(responseBody.data).toHaveProperty('model');
  expect(responseBody.data).toHaveProperty('year');
  expect(responseBody.data).toHaveProperty('dailyRate');
  expect(responseBody.data).toHaveProperty('mileage');
  expect(responseBody.data).toHaveProperty('available');

  //Persistence
  expect(responseBody.data.make).toEqual('test');
  expect(responseBody.data.model).toEqual('test');
  expect(responseBody.data.year).toEqual(2020);
  expect(responseBody.data.dailyRate).toEqual(35);
  expect(responseBody.data.mileage).toEqual(20000);
  expect(responseBody.data.available).toEqual(true);


  //Get new iD
  const newResponse = await request.get('/api/cars');
  expect(newResponse.status()).toBe(200);

  const newResponseBody = await newResponse.json();
  expect(newResponseBody.count).toEqual(carCount + 1);

});

test.afterAll(async ({ request }) => {
  const response = await request.delete(`/api/cars/${newlyAddedId}`)
  expect(response.status()).toEqual(200)
})