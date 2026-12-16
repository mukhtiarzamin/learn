/**
 * assignment.spec.ts
 *
 * Test Cases for Assignment Submission Feature
 *
 * This file contains the actual test scenarios for the assignment submission page.
 * It uses:
 * - AssignmentPage for interactions
 * - AssignmentValidators for assertions
 * - Playwright test framework for running tests
 *
 * TEST EXECUTION:
 * Run these tests with: npx playwright test tests/regression/assignment.spec.ts
 * Run only one test: npx playwright test tests/regression/assignment.spec.ts -g "TC01"
 * Run with headed browser: npx playwright test --headed
 */

import { test, expect } from '@playwright/test';
import { AssignmentPage } from '../../domains/assignment/pages/AssignmentPage';
import { AssignmentValidators } from '../../domains/assignment/validators/AssignmentValidators';

// Get the base URL from the config (from playwright.config.ts)
const BASE_URL = process.env.BASE_URL || 'https://demo.subexpert.com';

/**
 * TEST SUITE: Assignment Submission Functionality
 *
 * These tests verify that students can submit assignments correctly
 * and that validation works properly
 */
test.describe('Assignment Submission Tests', () => {
    /**
     * TEST SETUP: Run before each test
     *
     * This runs before every test in this suite
     * We navigate to the assignment page and create page objects
     */
    test.beforeEach(async ({ page }) => {
        // Create instances of our Page and Validators classes
        // These will be used in each test
        const assignmentPage = new AssignmentPage(page);

        // Navigate to the assignment submission page
        await assignmentPage.navigateToSubmissionPage(BASE_URL);

        // Store them so we can use them in tests (using test.use)
        await test.step('Setup: Navigate to assignment submission page', async () => {
            // This step shows in the report
        });
    });

    /**
     * TEST CASE 01: Verify Form Elements Are Present
     *
     * WHAT WE TEST:
     * - Assignment form exists
     * - Link field is visible
     * - Description field is visible
     * - Submit button is visible and enabled
     *
     * WHY THIS TEST IS IMPORTANT:
     * Basic sanity check that the page loads correctly
     * If this fails, nothing else will work
     *
     * PASS CRITERIA:
     * All form elements should be visible
     */
    test('TC01: Form elements are visible and submit button is enabled', async ({
        page
    }) => {
        // Create validators for this test
        const validators = new AssignmentValidators(page);

        // ACT & ASSERT: Check form state
        const formState = await validators.getFormState();

        // Verify all elements are present
        expect(formState.formPresent).toBe(true);
        expect(formState.linkFieldVisible).toBe(true);
        expect(formState.descriptionFieldVisible).toBe(true);
        expect(formState.submitButtonVisible).toBe(true);
        expect(formState.submitButtonEnabled).toBe(true);
    });

    /**
     * TEST CASE 02: Valid Assignment Submission - Happy Path
     *
     * WHAT WE TEST:
     * - User can fill link field with valid URL
     * - User can fill description field with text
     * - User can submit the form
     * - Success message appears after submission
     *
     * WHY THIS TEST IS IMPORTANT:
     * This is the main happy path - the normal workflow
     * If this fails, the core feature is broken
     *
     * PASS CRITERIA:
     * Success message should appear after submission
     */
    test('TC02: User can submit assignment with valid link and description', async ({
        page
    }) => {
        const assignmentPage = new AssignmentPage(page);
        const validators = new AssignmentValidators(page);

        // TEST DATA
        const validLink = 'https://www.dropbox.com/s/example/assignment.pdf';
        const validDescription = 'This is my completed assignment solution for the given problem';

        // ACT: Fill form and submit
        await assignmentPage.fillSubmissionForm(validLink, validDescription);
        await assignmentPage.clickSubmitButton();

        // ASSERT: Wait for success message and verify it appears
        const successAppeared = await validators.waitForSuccessMessage(5000);
        expect(successAppeared).toBe(true);

        // Additional assertion: Verify form is cleared (reset after submission)
        const isLinkEmpty = await validators.isSubmissionLinkFieldEmpty();
        const isDescEmpty = await validators.isDescriptionFieldEmpty();
        expect(isLinkEmpty).toBe(true);
        expect(isDescEmpty).toBe(true);
    });

    /**
     * TEST CASE 03: Empty Link Field Validation
     *
     * WHAT WE TEST:
     * - Description field has text
     * - Link field is EMPTY
     * - User clicks submit
     * - Validation error appears (required field)
     *
     * WHY THIS TEST IS IMPORTANT:
     * Tests that required field validation works
     * User cannot submit without a link
     *
     * PASS CRITERIA:
     * Error message should appear
     * No success message should appear
     */
    test('TC03: Validation error appears when submission link is empty', async ({
        page
    }) => {
        const assignmentPage = new AssignmentPage(page);
        const validators = new AssignmentValidators(page);

        // TEST DATA
        const emptyLink = ''; // Empty
        const validDescription = 'My assignment solution';

        // ACT: Try to submit with empty link
        await assignmentPage.fillSubmissionLink(emptyLink);
        await assignmentPage.fillDescription(validDescription);
        await assignmentPage.clickSubmitButton();

        // ASSERT: Error should appear
        const errorAppeared = await validators.waitForErrorMessage(5000);
        expect(errorAppeared).toBe(true);

        // Verify no success message
        const hasSuccess = await validators.isSuccessMessageVisible();
        expect(hasSuccess).toBe(false);

        // Verify form still has the description (data not lost)
        const descValue = await assignmentPage.getDescriptionValue();
        expect(descValue).toContain('assignment solution');
    });

    /**
     * TEST CASE 04: Empty Description Field Validation
     *
     * WHAT WE TEST:
     * - Link field has valid URL
     * - Description field is EMPTY
     * - User clicks submit
     * - Validation error appears (required field)
     *
     * WHY THIS TEST IS IMPORTANT:
     * Tests that required field validation works
     * User cannot submit without a description
     *
     * PASS CRITERIA:
     * Error message should appear
     * No success message should appear
     */
    test('TC04: Validation error appears when description is empty', async ({ page }) => {
        const assignmentPage = new AssignmentPage(page);
        const validators = new AssignmentValidators(page);

        // TEST DATA
        const validLink = 'https://www.dropbox.com/s/example/file.pdf';
        const emptyDescription = ''; // Empty

        // ACT: Try to submit with empty description
        await assignmentPage.fillSubmissionLink(validLink);
        await assignmentPage.fillDescription(emptyDescription);
        await assignmentPage.clickSubmitButton();

        // ASSERT: Error should appear
        const errorAppeared = await validators.waitForErrorMessage(5000);
        expect(errorAppeared).toBe(true);

        // Verify no success message
        const hasSuccess = await validators.isSuccessMessageVisible();
        expect(hasSuccess).toBe(false);

        // Verify form still has the link (data not lost)
        const linkValue = await assignmentPage.getSubmissionLinkValue();
        expect(linkValue).toContain('dropbox.com');
    });

    /**
     * TEST CASE 05: Invalid URL Format Validation
     *
     * WHAT WE TEST:
     * - Link field has INVALID URL (not starting with http/https)
     * - Description field has valid text
     * - User clicks submit
     * - Validation error appears (invalid URL format)
     *
     * WHY THIS TEST IS IMPORTANT:
     * Tests that URL format validation works
     * User cannot submit with malformed URLs
     *
     * PASS CRITERIA:
     * Error message should appear about invalid URL
     */
    test('TC05: Validation error appears when URL format is invalid', async ({ page }) => {
        const assignmentPage = new AssignmentPage(page);
        const validators = new AssignmentValidators(page);

        // TEST DATA
        const invalidLink = 'not-a-valid-url'; // Missing http/https
        const validDescription = 'My assignment work';

        // ACT: Try to submit with invalid URL
        await assignmentPage.fillSubmissionLink(invalidLink);
        await assignmentPage.fillDescription(validDescription);
        await assignmentPage.clickSubmitButton();

        // ASSERT: Error should appear
        const errorAppeared = await validators.waitForErrorMessage(5000);
        expect(errorAppeared).toBe(true);

        // Verify error contains URL-related message
        const errorText = await validators.getValidationErrorText();
        expect(errorText.toLowerCase()).toMatch(/url|format|invalid|http/);

        // Verify no success
        const hasSuccess = await validators.isSuccessMessageVisible();
        expect(hasSuccess).toBe(false);
    });

    /**
     * TEST CASE 06: Character Limit in Description Field
     *
     * WHAT WE TEST:
     * - Link field has valid URL
     * - Description field gets VERY LONG text (>500 characters)
     * - User clicks submit
     * - System handles it gracefully (either error or truncates)
     *
     * WHY THIS TEST IS IMPORTANT:
     * Tests edge case with large input
     * Server should handle long text without crashing
     *
     * PASS CRITERIA:
     * System should either reject with error OR accept and truncate
     * No crash or 500 error should occur
     */
    test('TC06: System handles long description gracefully', async ({ page }) => {
        const assignmentPage = new AssignmentPage(page);
        const validators = new AssignmentValidators(page);

        // TEST DATA
        const validLink = 'https://www.google.com/drive/example';
        // Create a description that's 600 characters long (exceeds typical limits)
        const longDescription = 'A'.repeat(600);

        // ACT: Try to submit with very long description
        await assignmentPage.fillSubmissionLink(validLink);
        await assignmentPage.fillDescription(longDescription);
        await assignmentPage.clickSubmitButton();

        // ASSERT: Wait and check what happens
        // The system should either:
        // A) Show error message about length
        // B) Accept and show success (with truncation)
        // C) Show some feedback message

        // Check if error appeared
        const errorAppeared = await validators.waitForErrorMessage(3000);

        if (errorAppeared) {
            // If error: verify it's about character limit
            const errorText = await validators.getValidationErrorText();
            expect(errorText.toLowerCase()).toMatch(/character|length|maximum|limit|too/);
        } else {
            // If no error: check if success appeared (accepted the input)
            const successAppeared = await validators.waitForSuccessMessage(3000);
            // Either success or error is fine - as long as system handles it
            expect(successAppeared || errorAppeared).toBe(true);
        }
    });

    /**
     * TEST CASE 07: Resubmission Updates Previous Assignment
     *
     * WHAT WE TEST:
     * - User submits assignment with Link1 and Desc1
     * - System shows success
     * - User submits AGAIN with different Link2 and Desc2
     * - System shows success again (previous submission replaced)
     *
     * WHY THIS TEST IS IMPORTANT:
     * Tests that users can update their submission
     * New submission should replace old one
     *
     * PASS CRITERIA:
     * Both submissions should succeed
     * Second submission should be recorded
     */
    test('TC07: User can resubmit and update previous assignment', async ({ page }) => {
        const assignmentPage = new AssignmentPage(page);
        const validators = new AssignmentValidators(page);

        // TEST DATA - First Submission
        const firstLink = 'https://www.dropbox.com/s/first-version/assignment.pdf';
        const firstDescription = 'First version of my assignment';

        // ACT: First submission
        await assignmentPage.submitAssignment(firstLink, firstDescription);

        // ASSERT: First submission succeeds
        let successAppeared = await validators.waitForSuccessMessage(5000);
        expect(successAppeared).toBe(true);

        // Wait a moment for page to reset
        await page.waitForTimeout(1000);

        // TEST DATA - Second Submission (updating)
        const secondLink = 'https://www.dropbox.com/s/second-version/assignment.pdf';
        const secondDescription = 'Updated version with corrections';

        // ACT: Second submission (resubmission)
        await assignmentPage.submitAssignment(secondLink, secondDescription);

        // ASSERT: Second submission also succeeds
        successAppeared = await validators.waitForSuccessMessage(5000);
        expect(successAppeared).toBe(true);

        // Form should be cleared after second submission
        const isLinkEmpty = await validators.isSubmissionLinkFieldEmpty();
        const isDescEmpty = await validators.isDescriptionFieldEmpty();
        expect(isLinkEmpty).toBe(true);
        expect(isDescEmpty).toBe(true);
    });

    /**
     * TEST CASE 08: Both Fields Empty Submission
     *
     * WHAT WE TEST:
     * - Both link and description fields are EMPTY
     * - User clicks submit
     * - Validation errors appear
     *
     * WHY THIS TEST IS IMPORTANT:
     * Edge case: what if user clicks submit without filling anything?
     * System should reject with errors
     *
     * PASS CRITERIA:
     * Error message should appear
     */
    test('TC08: Validation errors appear when both fields are empty', async ({ page }) => {
        const assignmentPage = new AssignmentPage(page);
        const validators = new AssignmentValidators(page);

        // ACT: Submit empty form (no data filled)
        await assignmentPage.submitEmptyForm();

        // ASSERT: Error should appear
        const errorAppeared = await validators.waitForErrorMessage(5000);
        expect(errorAppeared).toBe(true);

        // Verify no success
        const hasSuccess = await validators.isSuccessMessageVisible();
        expect(hasSuccess).toBe(false);

        // Both fields should still be empty
        const isLinkEmpty = await validators.isSubmissionLinkFieldEmpty();
        const isDescEmpty = await validators.isDescriptionFieldEmpty();
        expect(isLinkEmpty).toBe(true);
        expect(isDescEmpty).toBe(true);
    });
});
