package base;

import org.openqa.selenium.WebDriver;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.AfterMethod;

import utilities.DriverFactory;

public class TestBase {

    protected WebDriver driver;

    @BeforeMethod(alwaysRun = true)
    public void setup() {

        driver = DriverFactory.getDriver();

        System.out.println("Browser Started");
    }

    @AfterMethod(alwaysRun = true)
    public void tearDown() {

        DriverFactory.quitDriver();

        System.out.println("Browser Closed");
    }
}