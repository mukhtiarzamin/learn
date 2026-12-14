package tests;

import base.Authentication;
import org.testng.Assert;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;
import pages.LearningPage;
import pages.TopicQuestionsPage;

public class QuestionCategoryTests extends Authentication {

    private TopicQuestionsPage topicsPage;

    @BeforeMethod
    public void openSQETopic() {
        new LearningPage(driver).openSQECourse();

        topicsPage = new TopicQuestionsPage(driver);
        topicsPage.openTopics();
    }

    @Test
    public void TC07_verifyTrueFalseQuestionsOpen() {
        topicsPage.openTrueFalse();

        Assert.assertTrue(
                topicsPage.isTrueFalseContentDisplayed(),
                "The True/False questions heading should be visible."
        );
    }

    @Test
    public void TC08_verifyFillInTheBlanksOpen() {
        topicsPage.openFillBlanks();

        Assert.assertTrue(
                topicsPage.isFillBlankContentDisplayed(),
                "The Fill in the Blanks heading should be visible."
        );
    }

    @Test
    public void TC09_verifyShortQuestionsOpen() {
        topicsPage.openShortQuestions();

        Assert.assertTrue(
                topicsPage.isShortQuestionsContentDisplayed(),
                "The Short Questions heading should be visible."
        );
    }
}