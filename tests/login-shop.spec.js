// @ts-check
import { test, expect } from '@playwright/test';

// Page Object for Login Page
class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.checkbox = page.locator('input[type="checkbox"]');
    this.signInButton = page.locator('#signInBtn');
  }

  async goto() {
    await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.checkbox.check();
    await this.signInButton.click();
  }
}

// Page Object for Shop Page
class ShopPage {
  constructor(page) {
    this.page = page;
    this.productTitles = page.locator('.card-title');
  }

  async isIphoneXPresent() {
    const titles = await this.productTitles.allTextContents();
    return titles.some(title => title.trim() === 'iphone X');
  }
}

test('Login and verify iPhone X product', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('rahulshettyacademy', 'learning');

  // Wait for navigation to shop page
  await page.waitForURL('**/angularpractice/shop');

  const shopPage = new ShopPage(page);
  const isPresent = await shopPage.isIphoneXPresent();
  expect(isPresent).toBeTruthy();
});

///promptfor this test case
/*perform below steps manually first on browser to understand flow nd grab real locators
 and then frame a playwright test as per existing frameword pageobject standards. 
 create that test file in tests folder
navigate to https://rahulshettyacademy.com/loginpagePractise/
enter username as "rahulshettyacademy" and password as "learning"
select checkbox
click on Sign in button
wait until page is navigate to https://rahulshettyacademy.com/angularpractice/shop
verify if iphone X product is present on the page
*/
