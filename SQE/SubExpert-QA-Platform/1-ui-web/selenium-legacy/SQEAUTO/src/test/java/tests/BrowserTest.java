package tests;

import base.TestBase;
import org.testng.Assert;
import org.testng.annotations.Test;

public class BrowserTest extends TestBase {

    @Test
    public void verifyBrowserOpens() {

        driver.get("https://subexpert.com");

        String currentUrl = driver.getCurrentUrl();

        System.out.println("Current URL: " + currentUrl);

        Assert.assertTrue(
                currentUrl.contains("subexpert.com"),
                "Browser did not navigate to SubExpert"
        );
    }
}