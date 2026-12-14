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
}