package pages;

import org.openqa.selenium.*;
import org.openqa.selenium.support.ui.*;
import java.util.*;

public class SearchResultsPage {
    WebDriver driver;
    WebDriverWait wait;

    By priceElements = By.cssSelector("div.fareCard span.priceText");
    By nextDatesButton = By.cssSelector("button[aria-label='Next Dates']");

    public SearchResultsPage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, java.time.Duration.ofSeconds(15));
    }

    public void waitForSearchResults(String url) {
        wait.until(ExpectedConditions.urlContains(url));
    }

    public List<Integer> getAllPrices() {
        List<Integer> prices = new ArrayList<>();
        boolean hasNext = true;

        while (hasNext) {
            List<WebElement> elements = driver.findElements(priceElements);
            for (WebElement el : elements) {
                String text = el.getText().replaceAll("[^0-9]", "");
                if (!text.isEmpty()) prices.add(Integer.parseInt(text));
            }
            try {
                WebElement nextBtn = driver.findElement(nextDatesButton);
                if (nextBtn.isDisplayed()) {
                    nextBtn.click();
                    wait.until(ExpectedConditions.stalenessOf(elements.get(0)));
                } else {
                    hasNext = false;
                }
            } catch (NoSuchElementException e) {
                hasNext = false;
            }
        }
        return prices;
    }

    public void selectLowestFare(int lowestPrice) {
        driver.findElement(By.xpath("//span[contains(text(),'" + lowestPrice + "')]")).click();
    }

    public void clickViewPrices() {
        wait.until(ExpectedConditions.elementToBeClickable(By.xpath("//button[contains(text(),'View Prices')]"))).click();
    }

    public void verifyPopupText(String expected) {
        wait.until(ExpectedConditions.visibilityOfElementLocated(By.xpath("//*[contains(text(),'" + expected + "')]")));
    }

    public void clickBookNow() {
        wait.until(ExpectedConditions.elementToBeClickable(By.xpath("//button[contains(text(),'Book Now')]"))).click();
    }
}
