// @ts-check
import { expect } from '@playwright/test';

export class BookingPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.pageTitle = page.locator('h1:has-text("Complete your booking")');
    this.secureTripCheckbox = page.locator('label:has-text("Yes, Secure my trip.") input[type="checkbox"]');
    this.addNewAdultButton = page.locator('button:has-text("+ ADD NEW ADULT")');
    this.firstNameInput = page.locator('input[placeholder="First Name"]');
    this.lastNameInput = page.locator('input[placeholder="Last Name"]');
    this.genderMaleRadio = page.locator('input[value="MALE"]');
    this.mobileInput = page.locator('input[placeholder="Mobile No"]');
    this.emailInput = page.locator('input[placeholder="Email"]');
    this.bookingMobileInput = page.locator('input[placeholder="Mobile No"]');
    this.bookingEmailInput = page.locator('input[placeholder="Email"]');
    this.confirmBillingCheckbox = page.locator('label:has-text("Confirm and save billing details to your profile") input[type="checkbox"]');
    this.continueButton = page.locator('button:has-text("Continue")');
    this.reviewPopupText = page.locator('div[role="dialog"] h2');
    this.confirmButton = page.locator('button:has-text("Confirm")');
    this.stateContinueButton = page.locator('button:has-text("Continue")');
    this.seatsContinueButton = page.locator('button:has-text("Continue")');
    this.cabsContinueButton = page.locator('button:has-text("Continue")');
    this.proceedToPayButton = page.locator('button:has-text("Proceed to Pay")');
  }
  async verifyPageTitle() {
    await expect(this.pageTitle).toBeVisible();
  }
  async fillTravellerDetails() {
    await this.addNewAdultButton.click();
    await this.firstNameInput.fill('Demo');
    await this.lastNameInput.fill('User');
    await this.genderMaleRadio.check();
    await this.mobileInput.fill('9876543210');
    await this.emailInput.fill('demo@gmail.com');
    await this.bookingMobileInput.fill('9876543210');
    await this.bookingEmailInput.fill('demo@gmail.com');
    await this.confirmBillingCheckbox.check();
  }
  async continueBooking() {
    await this.continueButton.click();
  }
  async verifyReviewPopup() {
    await expect(this.reviewPopupText).toContainText('Review Details');
  }
  async confirmBooking() {
    await this.confirmButton.click();
  }
  async continueStateSection() {
    await this.stateContinueButton.click();
  }
  async continueSeatsSection() {
    await this.seatsContinueButton.click();
  }
  async continueCabsSection() {
    await this.cabsContinueButton.click();
  }
  async verifyProceedToPayVisible() {
    await expect(this.proceedToPayButton).toBeVisible();
  }
}
