// spec: tests/saucedemo.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Process', () => {
  test('Checkout Error When Missing First Name', async ({ page }) => {
    // Navigate to SauceDemo
    await page.goto('https://www.saucedemo.com');

    // Enter username standard_user
    await page.locator('input[placeholder=\'Username\']').fill('standard_user');

    // Enter password secret_sauce
    await page.locator('input[placeholder=\'Password\']').fill('secret_sauce');

    // Submit login by pressing Enter
    await page.keyboard.press('Enter');

    // Wait for Products to appear on inventory page
    await new Promise(f => setTimeout(f, 3 * 1000));
    await page.getByText("Products").first().waitFor({ state: 'visible' });

    // Add Sauce Labs Backpack to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Click shopping cart icon
    await page.locator('[data-test="shopping-cart-link"]').click();

    // Click Checkout button
    await page.locator('[data-test="checkout"]').click();

    // Enter Last Name: Doe
    await page.locator('input[placeholder=\'Last Name\']').fill('Doe');

    // Enter Zip: 12345
    await page.locator('input[placeholder=\'Zip/Postal Code\']').fill('12345');

    // Click Continue button
    await page.locator('[data-test="continue"]').click();

    // Verify error message appears for missing First Name
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });
});
