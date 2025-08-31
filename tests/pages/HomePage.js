// @ts-check
import { expect } from '@playwright/test';

export class HomePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.fromInput = page.locator('label[for="fromCity"] + div input');
    this.fromDropdown = page.locator('ul[role="listbox"] li');
    this.toInput = page.locator('label[for="toCity"] + div input');
    this.toDropdown = page.locator('ul[role="listbox"] li');
    this.datePicker = page.locator('label[for="departure"] + div input');
    this.dateCell = page.locator('div.DayPicker-Day[aria-label="Fri Aug 30 2025"]');
    this.searchButton = page.locator('a[class*="searchBtn"]');
  }
  async goto() {
    await this.page.goto('https://www.makemytrip.com/');
  }
  async selectFromCity(city) {
    await this.fromInput.click();
    await this.fromInput.fill(city);
    await this.page.waitForSelector('ul[role="listbox"] li');
    await this.fromDropdown.filter({ hasText: city }).first().click();
  }
  async selectToCity(city) {
    await this.toInput.click();
    await this.toInput.fill(city);
    await this.page.waitForSelector('ul[role="listbox"] li');
    await this.toDropdown.filter({ hasText: city }).first().click();
  }
  async selectDepartureDate() {
    await this.datePicker.click();
    await this.dateCell.click();
  }
  async searchFlights() {
    await this.searchButton.click();
  }
}
