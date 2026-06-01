import { test, expect } from '@playwright/test';

test('Exercise 1 - GET all cars', async ({ request }) => {
  
  const response = await request.get('/api/cars');
  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  expect(responseBody.success).toBeTruthy();
  expect(responseBody).toHaveProperty('count');
  expect(responseBody.data).toBeInstanceOf(Array);

  expect(responseBody.data).toHaveLength(responseBody.count);

  for (const car of responseBody.data){
    expect(car).toHaveProperty('id');
    expect(car).toHaveProperty('make');
    expect(car).toHaveProperty('model');
    expect(car).toHaveProperty('year');
    expect(car).toHaveProperty('dailyRate');
    expect(car).toHaveProperty('mileage');
    expect(car).toHaveProperty('available');
  

    expect(typeof car.id).toEqual('number');
    expect(typeof car.make).toEqual('string');
    expect(typeof car.model).toEqual('string');
    expect(typeof car.year).toEqual('number');
    expect(typeof car.dailyRate).toEqual('number');
    expect(typeof car.mileage).toEqual('number');
    expect(typeof car.available).toEqual('boolean');
  }

});
