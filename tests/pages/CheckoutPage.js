// @ts-check
import { expect } from '@playwright/test';

export class CheckoutPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.buyNowButton = page.locator('button:has-text("Buy Now")');
    this.countryInput = page.locator('input[placeholder="Select Country"]');
    this.countryDropdown = page.locator('.ta-results');
    this.placeOrderButton = page.locator('a:has-text("Place Order")');
    this.thankYouText = page.locator('h1:has-text("Thankyou for the order.")');
  }
  async buyProduct() {
    await this.buyNowButton.click();
  }
  async selectCountry(country) {
    await this.countryInput.fill(country);
    await this.countryDropdown.locator(`button:has-text("${country}")`).click();
  }
  async placeOrder() {
    await this.placeOrderButton.click();
  }
  async verifyThankYou() {
    await expect(this.thankYouText).toBeVisible();
  }
}
