import { test, expect } from './fixtures/auth-fixture';
import { CheckoutPage } from './pages/CheckoutPage';
import { ProductDetailPage } from './pages/ProductDetailPage';

test('Negative path: not possible to complete checkout without selecting a profile', async ({ authenticatedPage }) => {

  const checkoutPage = new CheckoutPage(authenticatedPage);
  const productDetailPage = new ProductDetailPage(authenticatedPage);

  await productDetailPage.goto('kitchen-appliances')
  // Add product to cart
  await productDetailPage.addProductToCart();

  // Proceed to checkout
  await checkoutPage.proceedToCheckout();

  // Assert that error is displayed
  await checkoutPage.assertErrorDisplayed();
  
});
