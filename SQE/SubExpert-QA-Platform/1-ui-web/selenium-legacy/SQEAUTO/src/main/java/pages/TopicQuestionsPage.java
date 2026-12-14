package pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.StaleElementReferenceException;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;
import java.util.Arrays;

public class TopicQuestionsPage {

    private final WebDriver driver;
    private final WebDriverWait wait;

    // ==============================
    // TOPICS LOCATOR
    // ==============================

    private final By topicsTab =
            By.id("tab66");

    // ==============================
    // QUESTION CATEGORY LOCATORS
    // ==============================

    private final By mcqTab =
            By.cssSelector("a[href*='/Topics/GetMCQs/']");

    private final By trueFalseTab =
            By.cssSelector("a[href*='/Topics/GetTrueFalse/']");

    private final By fillBlankTab =
            By.cssSelector("a[href*='/Topics/GetFillInBlanks/']");

    private final By shortQuestionsTab =
            By.cssSelector("a[href*='/Topics/GetShortQuestions/']");

    // ==============================
    // QUESTION HEADINGS
    // ==============================

    private final By mcqHeading =
            By.xpath(
                    "//*[contains(text(),'Multiple Choice Questions for')]"
            );

    private final By trueFalseHeading =
            By.xpath(
                    "//*[contains(text(),'True/False Questions for')]"
            );

    private final By fillBlankHeading =
            By.xpath(
                    "//*[contains(text(),'Fill in the Blanks')]"
            );

    private final By shortQuestionsHeading =
            By.xpath(
                    "//*[contains(text(),'Short Questions for')]"
            );

    // ==============================
    // ANSWER LOCATORS
    // Question ID: 14392
    // ==============================

    private final By viewAnswerButtons =
            By.xpath(
                    "//a[contains(@onclick,'elaborate_') " +
                            "and normalize-space()='View Answer']"
            );

    private String selectedQuestionId;

    // ==============================
    // CONSTRUCTOR
    // ==============================

    public TopicQuestionsPage(WebDriver driver) {

        this.driver = driver;

        this.wait = new WebDriverWait(
                driver,
                Duration.ofSeconds(20)
        );
    }

    // ==============================
    // SCROLL TO ELEMENT
    // ==============================

    private void scrollToElement(WebElement element) {

        ((JavascriptExecutor) driver).executeScript(
                "arguments[0].scrollIntoView({block:'center'});",
                element
        );
    }

    // ==============================
    // OPEN TOPICS
    // ==============================

    public void openTopics() {

        wait.until(
                ExpectedConditions.elementToBeClickable(
                        topicsTab
                )
        ).click();

        System.out.println("Topics tab clicked");

        wait.until(
                ExpectedConditions.urlContains(
                        "/Topics/ViewTopic/Software-Quality-Engineering/Introduction-to-SQE"
                )
        );

        System.out.println(
                "Introduction to SQE opened successfully"
        );
    }

    // ==============================
    // CLICK CATEGORY
    // ==============================

    private void clickCategory(By locator) {

        WebDriverWait categoryWait =
                new WebDriverWait(
                        driver,
                        Duration.ofSeconds(20)
                );

        categoryWait.ignoring(
                StaleElementReferenceException.class
        );

        categoryWait.until(webDriver -> {

            WebElement element =
                    webDriver.findElement(locator);

            scrollToElement(element);

            if (element.isDisplayed() && element.isEnabled()) {

                element.click();

                return true;
            }

            return false;
        });
    }

    // ==============================
    // OPEN MCQs
    // ==============================

    public void openMCQs() {

        clickCategory(mcqTab);

        System.out.println("MCQs tab clicked");
    }

    // ==============================
    // OPEN TRUE/FALSE
    // ==============================

    public void openTrueFalse() {

        clickCategory(trueFalseTab);

        System.out.println("True/False tab clicked");
    }

    // ==============================
    // OPEN FILL IN THE BLANKS
    // ==============================

    public void openFillBlanks() {

        clickCategory(fillBlankTab);

        System.out.println("FiB tab clicked");
    }

    // ==============================
    // OPEN SHORT QUESTIONS
    // ==============================

    public void openShortQuestions() {

        clickCategory(shortQuestionsTab);

        System.out.println("Short Questions tab clicked");
    }

    // ==============================
    // VERIFY MCQ CONTENT
    // ==============================

    public boolean isMCQContentDisplayed() {

        return wait.until(
                ExpectedConditions.visibilityOfElementLocated(
                        mcqHeading
                )
        ).isDisplayed();
    }

    // ==============================
    // VERIFY TRUE/FALSE CONTENT
    // ==============================

    public boolean isTrueFalseContentDisplayed() {

        return wait.until(
                ExpectedConditions.visibilityOfElementLocated(
                        trueFalseHeading
                )
        ).isDisplayed();
    }

    // ==============================
    // VERIFY FILL IN THE BLANKS
    // ==============================

    public boolean isFillBlankContentDisplayed() {

        return wait.until(
                ExpectedConditions.visibilityOfElementLocated(
                        fillBlankHeading
                )
        ).isDisplayed();
    }

    // ==============================
    // VERIFY SHORT QUESTIONS
    // ==============================

    public boolean isShortQuestionsContentDisplayed() {

        return wait.until(
                ExpectedConditions.visibilityOfElementLocated(
                        shortQuestionsHeading
                )
        ).isDisplayed();
    }

    // ==============================
    // CLICK VIEW ANSWER
    // ==============================

    public void clickSpecificViewAnswer() {

        WebDriverWait answerWait = new WebDriverWait(
                driver,
                Duration.ofSeconds(20)
        );

        answerWait.ignoring(
                StaleElementReferenceException.class
        );

        answerWait.until(webDriver -> {

            // Find a fresh View Answer element
            WebElement button = webDriver.findElement(
                    viewAnswerButtons
            );

            // Read the onclick attribute
            String onclick = button.getAttribute("onclick");

            // Extract the question ID
            java.util.regex.Pattern pattern =
                    java.util.regex.Pattern.compile(
                            "elaborate_(\\d+)"
                    );

            java.util.regex.Matcher matcher =
                    pattern.matcher(onclick);

            if (!matcher.find()) {
                throw new IllegalStateException(
                        "Question ID not found"
                );
            }

            String questionId = matcher.group(1);

            // Scroll to the button
            scrollToElement(button);

            // Find the same question's button again
            By freshButtonLocator = By.xpath(
                    "//a[contains(@onclick,'elaborate_"
                            + questionId + "')]"
            );

            WebElement freshButton =
                    webDriver.findElement(freshButtonLocator);

            if (freshButton.isDisplayed()
                    && freshButton.isEnabled()) {

                freshButton.click();

                selectedQuestionId = questionId;

                System.out.println(
                        "View Answer clicked for question: "
                                + selectedQuestionId
                );

                return true;
            }

            return false;
        });
    }


    // ==============================
    // VERIFY ANSWER VISIBILITY
    // ==============================

    public boolean isAnswerVisible() {

        if (selectedQuestionId == null) {
            throw new IllegalStateException(
                    "Click View Answer before checking visibility"
            );
        }

        By answerContent =
                By.id("elaborate_" + selectedQuestionId);

        return wait.until(
                ExpectedConditions.visibilityOfElementLocated(
                        answerContent
                )
        ).isDisplayed();
    }

    // ==============================
    // VERIFY ANSWER HIGHLIGHT
    // ==============================

    public boolean isAnswerHighlighted() {

        if (selectedQuestionId == null) {
            throw new IllegalStateException(
                    "Click View Answer before checking highlighting"
            );
        }

        By highlightedAnswer =
                By.id("A-" + selectedQuestionId);

        return wait.until(webDriver -> {

            String classes =
                    webDriver.findElement(
                            highlightedAnswer
                    ).getAttribute("class");

            return classes != null &&
                    java.util.Arrays.asList(
                            classes.split("\\s+")
                    ).contains("highlight");
        });
    }
}