// @ts-check
import { test } from '@playwright/test';
import { HomePage } from './pages/HomePage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { BookingPage } from './pages/BookingPage';

test('End-to-end flight booking flow on MakeMyTrip', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();
  await homePage.selectFromCity('Chennai');
  await homePage.selectToCity('Bengaluru');
  await homePage.selectDepartureDate();
  await homePage.searchFlights();
  await page.waitForURL('**/flight/search?itinerary=MAA-BLR-30/08/2025&tripType=O&paxType=A-1_C-0_I-0&intl=false&cabinClass=E&lang=eng');

  const searchResultsPage = new SearchResultsPage(page);
  await searchResultsPage.verifyFlightCardPresent();
  await searchResultsPage.selectLowestFare();
  await searchResultsPage.viewPrices();
  await searchResultsPage.verifyPopupText();
  await searchResultsPage.bookNow();
  await page.waitForURL('**/flight/reviewDetails/?itineraryId=*');

  const bookingPage = new BookingPage(page);
  await bookingPage.verifyPageTitle();
  await bookingPage.secureTripCheckbox.check();
  await bookingPage.fillTravellerDetails();
  await bookingPage.continueBooking();
  await bookingPage.verifyReviewPopup();
  await bookingPage.confirmBooking();
  await bookingPage.continueStateSection();
  await bookingPage.continueSeatsSection();
  await bookingPage.continueCabsSection();
  await bookingPage.verifyProceedToPayVisible();
});
