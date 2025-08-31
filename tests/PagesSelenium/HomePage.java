package pages;

import org.openqa.selenium.*;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class HomePage {
    WebDriver driver;
    WebDriverWait wait;

    By fromField = By.xpath("//input[@placeholder='From']");
    By toField = By.xpath("//input[@placeholder='To']");
    By searchButton = By.xpath("//a[contains(@class,'primaryBtn')]");

    public HomePage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, java.time.Duration.ofSeconds(15));
    }

    public void goTo() {
        driver.get("https://www.makemytrip.com/");
        try { driver.findElement(By.tagName("body")).click(); } catch (Exception e) {}
    }

    public void selectFromCity(String city) {
        wait.until(ExpectedConditions.elementToBeClickable(fromField)).click();
        driver.findElement(fromField).sendKeys(city);
        wait.until(ExpectedConditions.elementToBeClickable(By.xpath("//p[contains(text(),'" + city + "')]"))).click();
    }

    public void selectToCity(String city) {
        wait.until(ExpectedConditions.elementToBeClickable(toField)).click();
        driver.findElement(toField).sendKeys(city);
        wait.until(ExpectedConditions.elementToBeClickable(By.xpath("//p[contains(text(),'" + city + "')]"))).click();
    }

    public void selectDepartureDate(String day, String monthYear) {
        driver.findElement(By.xpath("//label[@for='departure']")).click();
        wait.until(ExpectedConditions.elementToBeClickable(
            By.xpath("//div[contains(@aria-label,'" + monthYear + "')]//p[text()='" + day + "']"))).click();
    }

    public void clickSearch() {
        driver.findElement(searchButton).click();
    }
}
