// @ts-check
import { expect } from '@playwright/test';

export class SearchResultsPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.priceValues = page.locator('.listingCard .priceSection .actual-price');
    this.nextDatesButton = page.locator('span[data-cy="nextDay"]');
    this.flightCards = page.locator('.listingCard');
    this.viewPricesButton = page.locator('button:has-text("View Prices")');
    this.bookNowButton = page.locator('button:has-text("Book Now")');
    this.popupText = page.locator('div[role="dialog"] h2');
  }
  async getAllPrices() {
    let prices = await this.priceValues.allTextContents();
    // Click next dates and collect more prices if available
    while (await this.nextDatesButton.isVisible()) {
      await this.nextDatesButton.click();
      await this.page.waitForTimeout(1000);
      prices = prices.concat(await this.priceValues.allTextContents());
    }
    return prices.map(p => parseInt(p.replace(/[^0-9]/g, '')));
  }
  async selectLowestFare() {
    const prices = await this.getAllPrices();
    const minPrice = Math.min(...prices);
    const minIndex = prices.indexOf(minPrice);
    await this.priceValues.nth(minIndex).click();
    return minPrice;
  }
  async verifyFlightCardPresent() {
    await expect(this.flightCards.first()).toBeVisible();
  }
  async viewPrices() {
    await this.viewPricesButton.click();
  }
  async verifyPopupText() {
    await expect(this.popupText).toContainText('Flight Details and Fare Options available for you!');
  }
  async bookNow() {
    await this.bookNowButton.click();
  }
}
