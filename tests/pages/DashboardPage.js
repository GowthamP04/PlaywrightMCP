// @ts-check
import { expect } from '@playwright/test';

export class DashboardPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.productCard = page.locator('.card-body:has-text("ADIDAS ORIGINAL")');
    this.addToCartButton = this.productCard.locator('text=Add To Cart');
    this.cartHeaderButton = page.locator('button[routerlink="/dashboard/cart"]');
  }
  async verifyProductVisible() {
    await expect(this.productCard).toBeVisible();
  }
  async addProductToCart() {
    await this.addToCartButton.click();
  }
  async goToCart() {
    await this.cartHeaderButton.click();
  }
}
