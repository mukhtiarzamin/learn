package pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;

public class LearningPage {

    private WebDriver driver;
    private WebDriverWait wait;

    // STEP 1: Learn menu locator
    private By learnButton =
            By.cssSelector(
                    "a[title='Learn from tutorials, Courses and learning path']"
            );

    // STEP 2: Computer Science locator
    private By computerScience =
            By.cssSelector(
                    "[onmouseover=\"showCategoryItems('TopCourses_2');\"]"
            );

    // STEP 3: Software Quality Engineering locator
    private By sqeCourse =
            By.xpath(
                    "//a[contains(@href,'Software-Quality-Engineering') "
                            + "and normalize-space(.)='Software Quality Engineering']"
            );


    // Constructor
    public LearningPage(WebDriver driver) {

        this.driver = driver;

        this.wait = new WebDriverWait(
                driver,
                Duration.ofSeconds(20)
        );
    }


    // STEP 1: Click Learn menu
    public void clickLearn() {

        wait.until(
                ExpectedConditions.elementToBeClickable(
                        learnButton
                )
        ).click();

        System.out.println("Learn menu opened");
    }


    // STEP 2: Hover over Computer Science
    public void hoverComputerScience() {

        System.out.println(
                "Searching for Computer Science..."
        );

        System.out.println(
                "Matching elements: "
                        + driver.findElements(computerScience).size()
        );

        WebElement computerScienceElement =
                wait.until(
                        ExpectedConditions.visibilityOfElementLocated(
                                computerScience
                        )
                );

        Actions actions = new Actions(driver);

        actions.moveToElement(
                computerScienceElement
        ).perform();

        System.out.println(
                "Mouse hovered over Computer Science"
        );
    }


    // STEP 3: Click Software Quality Engineering
    public void clickSQE() {

        System.out.println("Searching for SQE...");

        WebElement sqeElement = wait.until(driver -> {

            for (WebElement element :
                    driver.findElements(sqeCourse)) {

                if (element.isDisplayed() && element.isEnabled()) {
                    return element;
                }
            }

            return null;
        });

        System.out.println("Visible SQE link found");

        sqeElement.click();

        System.out.println("SQE clicked");

        wait.until(
                ExpectedConditions.urlContains(
                        "/Subjects/ViewSubject/Software-Quality-Engineering"
                )
        );

        System.out.println("SQE course opened successfully");
    }


    // Complete navigation method
    public void openSQECourse() {

        clickLearn();

        hoverComputerScience();

        clickSQE();
    }
}