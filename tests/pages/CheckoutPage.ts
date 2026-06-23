import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async fillContact(firstName: string, lastName: string, zip: string) {
    await this.page.fill('input[placeholder="First Name"]', firstName);
    await this.page.fill('input[placeholder="Last Name"]', lastName);
    await this.page.fill('input[placeholder="Zip/Postal Code"]', zip);
    await this.page.click('[data-test="continue"]');
  }

  async expectOverview() {
    await this.page.waitForSelector('text=Overview');
    await expect(this.page.locator('[data-test="payment-info-value"]')).toBeVisible();
    await expect(this.page.locator('[data-test="shipping-info-value"]')).toBeVisible();
    await expect(this.page.locator('[data-test="subtotal-label"]')).toBeVisible();
    await expect(this.page.locator('[data-test="tax-label"]')).toBeVisible();
  }
}
