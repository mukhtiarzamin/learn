package pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class LoginPage {

    private WebDriver driver;

    private By usernameField =
            By.id("UserName");

    public By passwordField =
            By.id("Password");

    private By loginButton =
            By.xpath("//*[@id='body']/div[1]/div/form/div[2]/input[2]");

    public LoginPage(WebDriver driver) {

        this.driver = driver;
    }

    public void enterUsername(String username) {

        driver.findElement(usernameField)
                .sendKeys(username);
    }

    public void enterPassword(String password) {

        driver.findElement(passwordField)
                .sendKeys(password);
    }

    public void clickLogin() {

        driver.findElement(loginButton)
                .click();
    }

    public void login(String username, String password) {

        enterUsername(username);

        enterPassword(password);

        clickLogin();
    }

    public void enterCredentials(String username, String password) {
    }

    public By passwordField() {
        By o = null;
        return o;
    }

}