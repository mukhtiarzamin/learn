package pages;

import java.time.Duration;

import org.openqa.selenium.By;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class SearchPage {

    private final By searchBox = By.id("txtSearch");
    private final By sqeCourseLink = By.linkText("Software Quality Engineering");
    private final WebDriverWait wait;

    public SearchPage(WebDriver driver) {
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(20));
    }

    public void enterSearchText(String text) {
        WebElement input = wait.until(
                ExpectedConditions.elementToBeClickable(searchBox)
        );
        input.clear();
        input.sendKeys(text, Keys.ENTER);
    }

    public String waitForSQECourseResult() {
        return wait.withMessage("Software Quality Engineering did not appear.")
                .until(ExpectedConditions.visibilityOfElementLocated(sqeCourseLink))
                .getText();
    }
}