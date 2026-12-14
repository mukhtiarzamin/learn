package tests;

import org.openqa.selenium.By;
import org.openqa.selenium.SearchContext;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import org.testng.Assert;
import org.testng.annotations.BeforeClass;
import org.testng.annotations.AfterClass;
import org.testng.annotations.Test;

import pages.LoginPage;
import utilities.DriverFactory;

import java.time.Duration;
import java.util.List;

public class VerifyDashboardTests {

    private WebDriver driver;
    private WebDriverWait wait;

    // Website details
    private static final String LOGIN_URL =
            "https://demo.subexpert.com/Account/Login";

    // Demo login credentials
    private static final String USERNAME = "hacker";
    private static final String PASSWORD = "samihere";

    // STEP 1: Open website and login automatically

    @BeforeClass(alwaysRun = true)
    public void setUp() {

        driver = DriverFactory.createChromeDriver();

        wait = new WebDriverWait(
                driver,
                Duration.ofSeconds(30)
        );

        System.out.println("Opening SubExpert...");

        driver.get(LOGIN_URL);

        LoginPage loginPage = new LoginPage(driver);

        // Enter username and password
        loginPage.enterCredentials(USERNAME, PASSWORD);

        System.out.println("Login details entered.");

        // Find login form
        WebElement form = loginPage.passwordField()
                .findElement((SearchContext) By.xpath("ancestor::form"));

        // Find submit button
        List<WebElement> buttons = form.findElements(
                By.cssSelector(
                        "button[type='submit'], input[type='submit']"
                )
        );

        // Submit login
        if (!buttons.isEmpty()) {

            wait.until(
                    ExpectedConditions.elementToBeClickable(
                            buttons.get(0)
                    )
            ).click();

        } else {

            form.submit();
        }

        System.out.println("Login submitted.");

        // Accept homepage or dashboard URL
        wait.until(d -> {

            String url = d.getCurrentUrl();

            return url.equals("https://demo.subexpert.com/")
                    || url.contains("/Home/Index");
        });

        System.out.println(
                "Current URL: " + driver.getCurrentUrl()
        );

        System.out.println(
                "Page title: " + driver.getTitle()
        );

        System.out.println("Website opened successfully.");
    }

    // Reusable method to check visible text

    private boolean checkText(String text) {

        By locator = By.xpath(
                "//*[contains(normalize-space(text()), '" +
                        text + "')]"
        );

        return wait.until(d -> {

            List<WebElement> elements = d.findElements(locator);

            for (WebElement element : elements) {

                if (element.isDisplayed()) {
                    return true;
                }
            }

            return false;
        });
    }

    // TEST 1: Verify Website

    @Test(priority = 1)
    public void verifyWebsite() {

        String currentURL = driver.getCurrentUrl();

        Assert.assertTrue(
                currentURL.contains("demo.subexpert.com"),
                "SubExpert website did not open"
        );

        Assert.assertFalse(
                driver.getTitle().trim().isEmpty(),
                "Website title is empty"
        );

        System.out.println("TEST 1 PASSED: Website verified");
    }

    // TEST 2: Verify Courses

    @Test(priority = 2)
    public void verifyCourses() {

        Assert.assertTrue(
                checkText("All Courses"),
                "Courses section is missing"
        );

        System.out.println("TEST 2 PASSED: Courses verified");
    }

    // TEST 3: Verify Performance

    @Test(priority = 3)
    public void verifyPerformance() {

        Assert.assertTrue(
                checkText("Your Performance Situation"),
                "Performance section is missing"
        );

        System.out.println("TEST 3 PASSED: Performance verified");
    }

    // TEST 4: Verify Contact Us

    @Test(priority = 4)
    public void verifyContactUs() {

        Assert.assertTrue(
                checkText("Contact Us"),
                "Contact Us section is missing"
        );

        System.out.println("TEST 4 PASSED: Contact Us verified");
    }

    // Close browser after tests

    @AfterClass(alwaysRun = true)
    public void tearDown() {

        if (driver != null) {

            driver.quit();

            System.out.println("Browser closed successfully.");
        }
    }
}