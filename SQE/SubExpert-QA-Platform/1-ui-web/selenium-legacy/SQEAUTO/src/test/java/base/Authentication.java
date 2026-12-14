package base;

import java.time.Duration;

import org.openqa.selenium.By;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.annotations.BeforeMethod;
import pages.LoginPage;

public class Authentication extends TestBase {

    private static final String LOGIN_URL =
            "https://demo.subexpert.com/Account/Login";

    private static final By USERNAME_FIELD = By.id("UserName");
    private static final By PASSWORD_FIELD = By.id("Password");
    private static final By LOG_OFF_LINK = By.linkText("Log off");

    @BeforeMethod(alwaysRun = true)
    public void authenticate() {
        driver.get(LOGIN_URL);

        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(30));
        wait.withMessage("Expected the SubExpert login form or the Log off link.")
                .until(ExpectedConditions.or(
                        ExpectedConditions.elementToBeClickable(USERNAME_FIELD),
                        ExpectedConditions.visibilityOfElementLocated(LOG_OFF_LINK)
                ));

        if (isLoggedIn()) {
            return;
        }

        String username = requireEnvironmentVariable("SUBEXPERT_USERNAME");
        String password = requireEnvironmentVariable("SUBEXPERT_PASSWORD");

        wait.withMessage("The Password field did not become ready.")
                .until(ExpectedConditions.elementToBeClickable(PASSWORD_FIELD));

        LoginPage loginPage = new LoginPage(driver);
        loginPage.login(username, password);

        wait.withMessage("Login was submitted, but the Log off link did not appear.")
                .until(ExpectedConditions.visibilityOfElementLocated(LOG_OFF_LINK));
    }

    private boolean isLoggedIn() {
        return driver.findElements(LOG_OFF_LINK)
                .stream()
                .anyMatch(element -> element.isDisplayed());
    }

    private String requireEnvironmentVariable(String name) {
        String value = System.getenv(name);

        if (value == null || value.isBlank()) {
            throw new IllegalStateException(
                    "Set " + name + " before running the student tests."
            );
        }

        return value;
    }
}
