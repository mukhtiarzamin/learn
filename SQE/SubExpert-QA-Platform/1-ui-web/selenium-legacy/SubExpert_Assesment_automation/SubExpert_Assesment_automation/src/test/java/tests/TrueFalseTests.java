package tests;

import base.Authentication;
import org.testng.Assert;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import pages.LearningPage;
import pages.TopicQuestionsPage;

/**
 * True/False section test cases for SubExpert (Software Quality Engineering).
 *
 * Flow (same as MCQTests):
 * Login (Authentication) -> Learn -> Computer Science -> SQE
 *   -> Topics -> True/False tab
 *
 * Place this file in: src/test/java/tests/TrueFalseTests.java
 */
public class TrueFalseTests extends Authentication {

    private TopicQuestionsPage topicsPage;

    // ==============================
    // COMMON SETUP
    // ==============================

    @BeforeMethod
    public void openSQETrueFalse() {

        // Navigate to Software Quality Engineering
        LearningPage learningPage =
                new LearningPage(driver);

        learningPage.openSQECourse();

        // Create Topics page object
        topicsPage =
                new TopicQuestionsPage(driver);

        // Open Topics
        topicsPage.openTopics();

        // Open True/False
        topicsPage.openTrueFalse();
    }

    // ==============================
    // TC07: VERIFY TRUE/FALSE OPENS
    // ==============================

    @Test
    public void TC07_verifyTrueFalseOpen() {

        Assert.assertTrue(
                topicsPage.isTrueFalseContentDisplayed(),
                "True/False content was not displayed"
        );

        Assert.assertTrue(
                driver.getCurrentUrl().contains("/Topics/GetTrueFalse/"),
                "True/False page URL is incorrect: "
                        + driver.getCurrentUrl()
        );

        System.out.println(
                "TC07 PASSED: True/False opened successfully"
        );
    }

    // ==============================
    // TC08: VERIFY ANSWER VISIBILITY
    // ==============================

    @Test
    public void TC08_verifyTrueFalseAnswerVisibility() {

        topicsPage.clickSpecificViewAnswer();

        Assert.assertTrue(
                topicsPage.isAnswerVisible(),
                "True/False answer was not displayed"
        );

        System.out.println(
                "TC08 PASSED: True/False answer became visible"
        );
    }

    // ==============================
    // TC09: VERIFY ANSWER HIGHLIGHT
    // ==============================

    @Test
    public void TC09_verifyTrueFalseAnswerHighlight() {

        topicsPage.clickSpecificViewAnswer();

        Assert.assertTrue(
                topicsPage.isAnswerHighlighted(),
                "True/False answer was not highlighted"
        );

        System.out.println(
                "TC09 PASSED: True/False answer highlighted"
        );
    }
}