package tests;

import base.Authentication;
import java.time.Duration;
import org.openqa.selenium.By;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.Test;

public class LoginTests extends Authentication {

    private static final By LOG_OFF_LINK = By.linkText("Log off");

    @Test
    public void TC01_verifySuccessfulStudentLogin() {
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(20));

        boolean loggedIn = wait.until(
                ExpectedConditions.visibilityOfElementLocated(LOG_OFF_LINK)
        ).isDisplayed();

        Assert.assertTrue(loggedIn,
                "Student login failed: Log off link is not visible");

        System.out.println("TC01 PASSED: Student logged in successfully");
    }

    @Test
    public void TC10_verifySuccessfulStudentLogout() {
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(20));

        wait.until(ExpectedConditions.elementToBeClickable(LOG_OFF_LINK))
                .click();

        wait.withMessage("The Log off link stayed visible after logout.")
                .until(ExpectedConditions.invisibilityOfElementLocated(LOG_OFF_LINK));
    }
}