import { test, expect } from './fixtures/auth.fixture.ts'
import {CategoryPage} from './pages/CategoryPage.ts'

test('Navigate to a page', async ({ authenticatePage }) => {
    const categoryPage = new CategoryPage(authenticatePage);

    await categoryPage.goto('Fitness');
    await categoryPage.getCategoryTitle();
});
