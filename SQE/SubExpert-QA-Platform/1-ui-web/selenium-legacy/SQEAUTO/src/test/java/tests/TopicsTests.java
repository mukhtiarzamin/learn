package tests;

import base.Authentication;
import org.testng.Assert;
import org.testng.annotations.Test;

import pages.LearningPage;
import pages.TopicQuestionsPage;

public class TopicsTests extends Authentication {

    @Test
    public void TC03_verifyTopicsPageOpens() {

        // Navigate to SQE
        LearningPage learningPage =
                new LearningPage(driver);

        learningPage.openSQECourse();

        // Create Topics page object
        TopicQuestionsPage topicsPage =
                new TopicQuestionsPage(driver);

        // Click Topics
        topicsPage.openTopics();

        // Verify the Topics tab exists
        Assert.assertTrue(
                driver.findElement(
                        org.openqa.selenium.By.id("tab66")
                ).isDisplayed(),
                "Topics tab is not displayed"
        );

        System.out.println("TC03: Topics tab clicked");
    }
}