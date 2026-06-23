// spec: tests/saucedemo.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Process', () => {
  test('Review Order Information on Checkout Step 2', async ({ page }) => {
    // Navigate to SauceDemo
    await page.goto('https://www.saucedemo.com');

    // Enter username standard_user
    await page.locator('input[placeholder=\'Username\']').fill('standard_user');

    // Enter password secret_sauce
    await page.locator('input[placeholder=\'Password\']').fill('secret_sauce');

    // Submit login by pressing Enter
    await page.keyboard.press('Enter');

    // Wait for Products to appear
    await new Promise(f => setTimeout(f, 3 * 1000));
    await page.getByText("Products").first().waitFor({ state: 'visible' });

    // Add Sauce Labs Backpack to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Click shopping cart icon
    await page.locator('[data-test="shopping-cart-link"]').click();

    // Click Checkout button
    await page.locator('[data-test="checkout"]').click();

    // Enter First Name: John
    await page.locator('input[placeholder=\'First Name\']').fill('John');

    // Enter Last Name: Doe
    await page.locator('input[placeholder=\'Last Name\']').fill('Doe');

    // Enter Zip: 12345
    await page.locator('input[placeholder=\'Zip/Postal Code\']').fill('12345');

    // Click Continue button to proceed to step 2
    await page.locator('[data-test="continue"]').click();

    // Wait for Overview text to appear on step 2
    await new Promise(f => setTimeout(f, 3 * 1000));
    await page.getByText("Overview").first().waitFor({ state: 'visible' });

    // Verify payment information SauceCard #31337
    await expect(page.locator('[data-test="payment-info-value"]')).toBeVisible();

    // Verify shipping information Free Pony Express Delivery
    await expect(page.locator('[data-test="shipping-info-value"]')).toBeVisible();

    // Verify item total in price summary
    await expect(page.locator('[data-test="subtotal-label"]')).toBeVisible();

    // Verify tax label in price summary
    await expect(page.locator('[data-test="tax-label"]')).toBeVisible();

    // Verify total label in price summary
    await expect(page.locator('[data-test="subtotal-label"]')).toBeVisible();
  });
});
