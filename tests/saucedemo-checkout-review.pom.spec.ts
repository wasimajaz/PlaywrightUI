import { test, expect } from './fixtures/fixtures';
import { LoginPage } from './pages/LoginPage';
import { ProductPage } from './pages/ProductPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';

test.describe('Checkout Process (POM + fixtures)', () => {
  test('Review Order Information on Checkout Step 2', async ({ page, data }) => {
    const login = new LoginPage(page);
    const product = new ProductPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await login.goto();
    await login.login(data.users.standard_user.username, data.users.standard_user.password);

    await product.addToCartByTestId(data.checkout.productTestId);
    await product.openCart();
    await cart.checkout();

    await checkout.fillContact(data.checkout.firstName, data.checkout.lastName, data.checkout.zip);
    await checkout.expectOverview();
  });
});
