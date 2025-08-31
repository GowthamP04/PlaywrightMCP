package pages;

import org.openqa.selenium.*;
import org.openqa.selenium.support.ui.*;

public class BookingPage {
    WebDriver driver;
    WebDriverWait wait;

    By secureTripCheckbox = By.xpath("//label[contains(text(),'Secure my trip')]");
    By continueButton = By.xpath("//button[contains(text(),'Continue')]");