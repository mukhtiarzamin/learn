package base;

import org.openqa.selenium.By;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.testng.Assert;
import org.testng.annotations.BeforeMethod;
import pages.LoginPage;

import java.time.Duration;

public class Authentication extends TestBase {

    @BeforeMethod(alwaysRun = true)
    public void authenticate() {

        // Step 1: Open SubExpert
        driver.get("https://demo.subexpert.com/");

        // Step 2: Create explicit wait
        WebDriverWait wait = new WebDriverWait(
                driver,
                Duration.ofSeconds(20)
        );

        // Step 3: Check if the student is already logged in
        if (isLoggedIn()) {

            System.out.println("Student already logged in");

            return;
        }

        // Step 4: Read credentials from environment variables
        String username = System.getenv("SUBEXPERT_USERNAME");

        String password = System.getenv("SUBEXPERT_PASSWORD");

        // Step 5: Verify credentials are available
        Assert.assertNotNull(
                username,
                "SUBEXPERT_USERNAME environment variable is missing"
        );

        Assert.assertNotNull(
                password,
                "SUBEXPERT_PASSWORD environment variable is missing"
        );

        Assert.assertFalse(
                username.isBlank(),
                "SUBEXPERT_USERNAME environment variable is blank"
        );

        Assert.assertFalse(
                password.isBlank(),
                "SUBEXPERT_PASSWORD environment variable is blank"
        );

        // Step 6: Create LoginPage object
        LoginPage loginPage = new LoginPage(driver);

        // Step 7: Perform login
        loginPage.login(username, password);

        // Step 8: Wait for successful login
        wait.until(
                ExpectedConditions.visibilityOfElementLocated(
                        By.linkText("Log off")
                )
        );

        System.out.println("Student logged in successfully");
    }

    private boolean isLoggedIn() {

        return driver.findElements(
                By.linkText("Log off")
        ).stream().anyMatch(element -> element.isDisplayed());
    }
}