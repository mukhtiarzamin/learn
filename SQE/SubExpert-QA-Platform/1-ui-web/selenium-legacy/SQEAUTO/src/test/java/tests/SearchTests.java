package tests;

import base.Authentication;
import org.testng.Assert;
import org.testng.annotations.Test;
import pages.SearchPage;

public class SearchTests extends Authentication {

    @Test
    public void TC11_verifySQECourseAppearsInSearch() {
        SearchPage searchPage = new SearchPage(driver);

        String expectedCourse = "Software Quality Engineering";
        searchPage.enterSearchText(expectedCourse);

        String actualCourse = searchPage.waitForSQECourseResult();

        Assert.assertEquals(
                actualCourse,
                expectedCourse,
                "The search result should show the SQE course."
        );
    }
}