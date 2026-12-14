package tests;

import base.Authentication;
import org.openqa.selenium.By;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.Test;

import java.time.Duration;

public class LoginTests extends Authentication {

    @Test
    public void TC01_verifySuccessfulStudentLogin() {

        WebDriverWait wait = new WebDriverWait(
                driver,
                Duration.ofSeconds(20)
        );

        boolean loggedIn = wait.until(
                ExpectedConditions.visibilityOfElementLocated(
                        By.linkText("Log off")
                )
        ).isDisplayed();

        Assert.assertTrue(
                loggedIn,
                "Student login failed: Log off link is not visible"
        );

        System.out.println("TC01 PASSED: Student logged in successfully");
    }
}