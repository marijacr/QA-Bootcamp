import { test, expect } from '@playwright/test';

test.describe('Test 7: Login', () => {
    test('Login WITH valid credentials', async ({ request }) => {

        const response = await request.get('/api/secure/cars',
        {
            headers:{
                Authorization: 'Basic ' + Buffer
                .from('bootcamp:test123')
                .toString('base64')
            }
        });

        expect(response.status()).toBe(200);
        const responseBody = await response.json();
        expect(responseBody.success).toBeTruthy();
        expect(responseBody.authenticated_user).toEqual('bootcamp');
    
    });

    test('Login WITHOUT credentials', async ({ request }) => {

        const response = await request.get('/api/secure/cars');

        expect(response.status()).toBe(401);

    
    });
});
