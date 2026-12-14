
package pages;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;

public class TrueFalsePage {

    WebDriver driver;
    WebDriverWait wait;

    public TrueFalsePage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(
                driver, Duration.ofSeconds(15)
        );
    }

    // Verify that True/False section is displayed
    public boolean isTrueFalsePageDisplayed() {
        return driver.getPageSource()
                .toLowerCase()
                .contains("true");
    }
}
