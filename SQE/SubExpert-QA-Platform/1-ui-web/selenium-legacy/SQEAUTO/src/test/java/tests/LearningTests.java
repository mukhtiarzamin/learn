package tests;

import base.Authentication;
import org.testng.Assert;
import org.testng.annotations.Test;
import pages.LearningPage;

public class LearningTests extends Authentication {

    @Test
    public void TC02_verifySQECourseOpens() {

        LearningPage learningPage =
                new LearningPage(driver);

        learningPage.openSQECourse();

        String currentUrl =
                driver.getCurrentUrl();

        Assert.assertTrue(
                currentUrl.contains(
                        "/Subjects/ViewSubject/Software-Quality-Engineering"
                ),
                "SQE course did not open"
        );

        System.out.println(
                "TC02 PASSED: SQE course opened successfully"
        );
    }
}