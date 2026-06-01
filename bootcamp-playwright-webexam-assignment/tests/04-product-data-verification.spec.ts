import { test, expect } from '@playwright/test';
import {CategoryPage} from './pages/CategoryPage.ts'

test('Check does the information match', async ({ page }) => {
    const categoryPage = new CategoryPage(page);

    await categoryPage.goto('Kitchen Appliances');

    await page.getByRole('link', { name: 'Variable Temperature Electric' }).click();
    await page.locator('div').filter({ hasText: /^4\.8 out of 5$/ }).click();
    await page.locator('div').filter({ hasText: /^\$89\.99$/ }).click();
    await page.getByText('Premium electric kettle with').click();
    //use POM for checking whether the information match -> from category page and PDP
    //could use getCategoryTitle()
    //access the info from the category page ->Title - have text('Variable Temperature...'), reviews -match the text 4.8, price

});
