// @ts-check
import { test } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { CheckoutPage } from './pages/CheckoutPage';

test('End-to-end order flow for ADIDAS ORIGINAL', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('student1@gail.com', 'Test@123');
  await page.waitForURL('**/dashboard/dash');

  const dashboardPage = new DashboardPage(page);
  await dashboardPage.verifyProductVisible();
  await dashboardPage.addProductToCart();
  await page.waitForTimeout(1000); // Wait for cart update
  await dashboardPage.goToCart();
  await page.waitForURL('**/dashboard/cart');

  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.buyProduct();
  await page.waitForURL('**/dashboard/order?prop=*');
  await checkoutPage.selectCountry('india');
  await checkoutPage.placeOrder();
  await page.waitForURL('**/dashboard/thanks?prop=*');
  await checkoutPage.verifyThankYou();
});
