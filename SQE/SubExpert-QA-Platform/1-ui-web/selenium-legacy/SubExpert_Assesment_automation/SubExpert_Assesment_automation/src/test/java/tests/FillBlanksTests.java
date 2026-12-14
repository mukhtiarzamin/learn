package tests;

import base.Authentication;
import org.testng.Assert;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import pages.LearningPage;
import pages.TopicQuestionsPage;

/**
 * Fill in the Blanks section test cases for SubExpert (Software Quality Engineering).
 *
 * Flow (same as MCQTests / TrueFalseTests):
 * Login (Authentication) -> Learn -> Computer Science -> SQE
 *   -> Topics -> Fill in the Blanks tab
 *
 * Place this file in: src/test/java/tests/FillBlanksTests.java
 */
public class FillBlanksTests extends Authentication {

    private TopicQuestionsPage topicsPage;

    // ==============================
    // COMMON SETUP
    // ==============================

    @BeforeMethod
    public void openSQEFillBlanks() {

        // Navigate to Software Quality Engineering
        LearningPage learningPage =
                new LearningPage(driver);

        learningPage.openSQECourse();

        // Create Topics page object
        topicsPage =
                new TopicQuestionsPage(driver);

        // Open Topics
        topicsPage.openTopics();

        // Open Fill in the Blanks
        topicsPage.openFillBlanks();
    }

    // ==============================
    // TC10: VERIFY FILL IN THE BLANKS OPENS
    // ==============================

    @Test
    public void TC10_verifyFillBlanksOpen() {

        Assert.assertTrue(
                topicsPage.isFillBlankContentDisplayed(),
                "Fill in the Blanks content was not displayed"
        );

        Assert.assertTrue(
                driver.getCurrentUrl().contains("/Topics/GetFillInBlanks/"),
                "Fill in the Blanks page URL is incorrect: "
                        + driver.getCurrentUrl()
        );

        System.out.println(
                "TC10 PASSED: Fill in the Blanks opened successfully"
        );
    }

    // ==============================
    // TC11: VERIFY ANSWER VISIBILITY
    // ==============================

    @Test
    public void TC11_verifyFillBlanksAnswerVisibility() {

        topicsPage.clickSpecificViewAnswer();

        Assert.assertTrue(
                topicsPage.isAnswerVisible(),
                "Fill in the Blanks answer was not displayed"
        );

        System.out.println(
                "TC11 PASSED: Fill in the Blanks answer became visible"
        );
    }

    // ==============================
    // TC12: VERIFY ANSWER HIGHLIGHT
    // ==============================

    @Test
    public void TC12_verifyFillBlanksAnswerHighlight() {

        topicsPage.clickSpecificViewAnswer();

        Assert.assertTrue(
                topicsPage.isAnswerHighlighted(),
                "Fill in the Blanks answer was not highlighted"
        );

        System.out.println(
                "TC12 PASSED: Fill in the Blanks answer highlighted"
        );
    }
}