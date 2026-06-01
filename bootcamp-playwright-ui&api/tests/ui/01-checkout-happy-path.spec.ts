import { test, expect } from './fixtures/auth-fixture';
import { CheckoutPage } from './pages/CheckoutPage';
import { ProductDetailPage } from './pages/ProductDetailPage';

test('Happy path: complete checkout with selected profile and product', async ({ authenticatedPage }) => {

  const checkoutPage = new CheckoutPage(authenticatedPage);
  const productDetailPage= new ProductDetailPage(authenticatedPage); 

  await productDetailPage.goToProfile()
  await productDetailPage.assertProfilePage();
  await productDetailPage.selectProfile();
  await productDetailPage.assertProfileIsSelected();

  await productDetailPage.goto('kitchen-appliances');
  // Add product to cart
  await productDetailPage.addProductToCart();

  await productDetailPage.assertProductIsAdded();

  // Proceed to checkout
  await checkoutPage.proceedToCheckout();

  await checkoutPage.fillInCheckoutInfo();

  // Assert success
  await checkoutPage.assertCheckoutSuccess();
  
});



