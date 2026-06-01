import { test, expect } from './fixtures/auth.fixture.ts'
import {CategoryPage} from './pages/CategoryPage.ts'

test('Navigation menu contains categories', async ({ authenticatePage }) => {
  await expect(authenticatePage.getByText('HomeKitchen')).toBeVisible();
  await expect(authenticatePage.getByText('Kitchen Appliances')).toBeVisible();
  await expect(authenticatePage.getByText('Fitness')).toBeVisible();
  await expect(authenticatePage.getByText('Help Center')).toBeVisible();

});

//foreach() and then check if each navigation link contains a title related to that page
//an array of navigation links - better to have it in a separate file and then import/call it here
const navLinks = [
  { name:'Kitchen Appliances', title:'Kitchen Appliances'},
  { name:'Fitness', title:'Products' },
  { name: 'Help Center', title: 'Help Center' }
].forEach((link)=>{
  test(`Navigate category ${link.name}`, async ({ page }) => {
      //could maybe use goto('link.name')
      //check if the title from category page = title from product detail page (link.title)
    })
})

//recorded test
test('Test verifies each category link navigates correctly', async ({ authenticatePage }) => {
  await authenticatePage.getByRole('link', { name: 'Kitchen Appliances', exact: true }).click();
  await expect(authenticatePage.getByRole('heading', { name: 'Kitchen Appliances' })).toBeVisible();
  await authenticatePage.getByRole('link', { name: 'Fitness'}).click();
  await expect(authenticatePage.getByRole('heading', { name: 'Products'})).toBeVisible();
  await authenticatePage.getByRole('navigation').getByRole('link', { name: 'Help Center' }).click()
  await expect(authenticatePage.getByRole('heading', { name: 'Help Center'})).toBeVisible();
});
