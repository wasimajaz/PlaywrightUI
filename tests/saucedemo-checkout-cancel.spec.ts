// spec: tests/saucedemo.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Process', () => {
  test('Cancel Checkout from Step 1', async ({ page }) => {
    // Navigate to SauceDemo
    await page.goto('https://www.saucedemo.com');

    // Enter username standard_user
    await page.locator('input[placeholder=\'Username\']').fill('standard_user');

    // Enter password secret_sauce
    await page.locator('input[placeholder=\'Password\']').fill('secret_sauce');

    // Submit login by pressing Enter
    await page.keyboard.press('Enter');

    // Wait for Products text to appear
    await page.getByText('Products').first().waitFor({ state: 'visible' });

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

    // Click Cancel button to cancel checkout
    await page.locator('[data-test="cancel"]').click();

    // Verify product still in cart after cancellation
    await expect(page.locator('[data-test="item-4-title-link"]')).toBeVisible();
  });
});
