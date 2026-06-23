import { Page } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async addToCartByTestId(testId: string) {
    await this.page.click(`[data-test="add-to-cart-${testId}"]`);
  }

  async openCart() {
    await this.page.click('[data-test="shopping-cart-link"]');
  }
}
