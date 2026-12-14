package tests;

import base.Authentication;
import org.testng.Assert;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

import pages.LearningPage;
import pages.TopicQuestionsPage;

public class MCQTests extends Authentication {

    private TopicQuestionsPage topicsPage;

    // ==============================
    // COMMON SETUP
    // ==============================

    @BeforeMethod
    public void openSQEMCQs() {

        // Navigate to Software Quality Engineering
        LearningPage learningPage =
                new LearningPage(driver);

        learningPage.openSQECourse();

        // Create Topics page object
        topicsPage =
                new TopicQuestionsPage(driver);

        // Open Topics
        topicsPage.openTopics();

        // Open MCQs
        topicsPage.openMCQs();
    }


    // ==============================
    // TC04: VERIFY MCQs OPEN
    // ==============================

    @Test
    public void TC04_verifyMCQsOpen() {

        Assert.assertTrue(
                topicsPage.isMCQContentDisplayed(),
                "MCQ content was not displayed"
        );

        System.out.println(
                "TC04 PASSED: MCQs opened successfully"
        );
    }

    // ==============================
    // TC05: VERIFY ANSWER VISIBILITY
    // ==============================

    @Test
    public void TC05_verifyMCQAnswerVisibility() {

        topicsPage.clickSpecificViewAnswer();

        Assert.assertTrue(
                topicsPage.isAnswerVisible(),
                "MCQ answer was not displayed"
        );

        System.out.println(
                "TC05 PASSED: MCQ answer became visible"
        );
    }

    // ==============================
    // TC06: VERIFY ANSWER HIGHLIGHT
    // ==============================

    @Test
    public void TC06_verifyMCQAnswerHighlight() {

        topicsPage.clickSpecificViewAnswer();

        Assert.assertTrue(
                topicsPage.isAnswerHighlighted(),
                "MCQ answer was not highlighted"
        );

        System.out.println(
                "TC06 PASSED: MCQ answer highlighted"
        );
    }

    // ==============================
    // TC07: VERIFY TRUE/FALSE ANSWER
    // ==============================

    @Test
    public void TC07_verifyTrueFalseAnswerCanBeReviewed() {

        topicsPage.openTrueFalse();

        Assert.assertTrue(
                topicsPage.isTrueFalseContentDisplayed(),
                "True/False questions were not displayed"
        );

        topicsPage.clickSpecificViewAnswer();

        Assert.assertTrue(
                topicsPage.isAnswerVisible(),
                "True/False answer was not displayed"
        );

        System.out.println(
                "TC07 PASSED: True/False answer became visible"
        );
    }

    // ==============================
    // TC08: VERIFY TRUE/FALSE ANSWER HIGHLIGHT
    // ==============================

    @Test
    public void TC08_verifyTrueFalseAnswerHighlight() {

        topicsPage.openTrueFalse();

        Assert.assertTrue(
                topicsPage.isTrueFalseContentDisplayed(),
                "True/False questions were not displayed"
        );

        topicsPage.clickSpecificViewAnswer();

        Assert.assertTrue(
                topicsPage.isAnswerHighlighted(),
                "True/False correct answer was not highlighted"
        );

        System.out.println(
                "TC08 PASSED: True/False correct answer highlighted"
        );
    }

    // ==============================
    // TC09: VERIFY FILL-IN-THE-BLANKS ANSWER
    // ==============================

    @Test
    public void TC09_verifyFillBlankAnswerCanBeReviewed() {

        topicsPage.openFillBlanks();

        Assert.assertTrue(
                topicsPage.isFillBlankContentDisplayed(),
                "Fill-in-the-Blanks questions were not displayed"
        );

        topicsPage.clickSpecificViewAnswer();

        Assert.assertTrue(
                topicsPage.isAnswerVisible(),
                "Fill-in-the-Blanks answer was not displayed"
        );

        System.out.println(
                "TC09 PASSED: Fill-in-the-Blanks answer became visible"
        );
    }

    // ==============================
    // TC10: VERIFY FILL-IN-THE-BLANKS ANSWER HIGHLIGHT
    // ==============================

    @Test
    public void TC10_verifyFillBlankAnswerHighlight() {

        topicsPage.openFillBlanks();

        Assert.assertTrue(
                topicsPage.isFillBlankContentDisplayed(),
                "Fill-in-the-Blanks questions were not displayed"
        );

        topicsPage.clickSpecificViewAnswer();

        Assert.assertTrue(
                topicsPage.isAnswerHighlighted(),
                "Fill-in-the-Blanks correct answer was not highlighted"
        );

        System.out.println(
                "TC10 PASSED: Fill-in-the-Blanks correct answer highlighted"
        );
    }

    // ==============================
    // TC11: VERIFY SHORT QUESTION ANSWER
    // ==============================

    @Test
    public void TC11_verifyShortQuestionAnswerCanBeReviewed() {

        topicsPage.openShortQuestions();

        Assert.assertTrue(
                topicsPage.isShortQuestionsContentDisplayed(),
                "Short questions were not displayed"
        );

        topicsPage.clickSpecificViewAnswer();

        Assert.assertTrue(
                topicsPage.isAnswerVisible(),
                "Short question answer was not displayed"
        );

        System.out.println(
                "TC11 PASSED: Short question answer became visible"
        );
    }
}
