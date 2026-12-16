/**
 * AssignmentPage.ts
 *
 * This file contains all the methods to INTERACT with the Assignment Submission page.
 *
 * WHY THIS FILE EXISTS:
 * Instead of calling Playwright methods directly in tests, we use methods here.
 * This makes tests cleaner and easier to read.
 *
 * RULE: This class should NOT contain any assertions (checks).
 * Assertions go in the Validators class.
 *
 * This follows the Page Object Model pattern - Pages layer.
 */

import { Page } from '@playwright/test';
import { AssignmentLocators } from '../locators/AssignmentLocators';

export class AssignmentPage {
    // Constructor - runs when you create a new AssignmentPage
    // Takes the Playwright page object as a parameter
    constructor(private page: Page) {}

    /**
     * Navigate to the assignment submission page
     *
     * This method goes to the assignment submission URL
     *
     * @param baseURL - The base URL of the application (from config)
     *
     * USAGE IN TEST:
     * await assignmentPage.navigateToSubmissionPage(baseURL);
     */
    async navigateToSubmissionPage(baseURL: string) {
        // Go to the assignment submission page
        // /Assignment/Submit is the URL path on SubExpert
        await this.page.goto(`${baseURL}/Assignment/Submit`);

        // Wait for the form to load (optional but good practice)
        await this.page.waitForSelector(AssignmentLocators.assignmentForm, {
            timeout: 5000 // Wait up to 5 seconds
        });
    }

    /**
     * Fill the entire submission form with link and description
     *
     * This method fills both fields at once
     *
     * @param link - The submission link (URL to cloud storage)
     * @param description - The assignment description
     *
     * USAGE IN TEST:
     * await assignmentPage.fillSubmissionForm('https://dropbox.com/...', 'My assignment');
     */
    async fillSubmissionForm(link: string, description: string) {
        // Fill the submission link field
        await this.page.fill(AssignmentLocators.submissionLink, link);

        // Fill the description field
        await this.page.fill(AssignmentLocators.description, description);
    }

    /**
     * Fill only the submission link field
     *
     * This is useful when you want to test just the link field
     *
     * @param link - The submission link URL
     *
     * USAGE IN TEST:
     * await assignmentPage.fillSubmissionLink('https://example.com');
     */
    async fillSubmissionLink(link: string) {
        await this.page.fill(AssignmentLocators.submissionLink, link);
    }

    /**
     * Fill only the description field
     *
     * This is useful when you want to test just the description field
     *
     * @param description - The assignment description
     *
     * USAGE IN TEST:
     * await assignmentPage.fillDescription('My assignment solution');
     */
    async fillDescription(description: string) {
        await this.page.fill(AssignmentLocators.description, description);
    }

    /**
     * Clear the submission link field
     *
     * Removes all text from the link field
     *
     * USAGE IN TEST:
     * await assignmentPage.clearSubmissionLink();
     */
    async clearSubmissionLink() {
        // Triple-click to select all, then delete
        await this.page.click(AssignmentLocators.submissionLink);
        await this.page.keyboard.press('Control+A'); // Select all
        await this.page.keyboard.press('Delete'); // Delete
    }

    /**
     * Clear the description field
     *
     * Removes all text from the description field
     *
     * USAGE IN TEST:
     * await assignmentPage.clearDescription();
     */
    async clearDescription() {
        await this.page.click(AssignmentLocators.description);
        await this.page.keyboard.press('Control+A'); // Select all
        await this.page.keyboard.press('Delete'); // Delete
    }

    /**
     * Click the submit button
     *
     * Submits the assignment form
     *
     * USAGE IN TEST:
     * await assignmentPage.clickSubmitButton();
     */
    async clickSubmitButton() {
        // Click the submit button
        await this.page.click(AssignmentLocators.submitButton);

        // Wait a bit for the response (optional but good practice)
        // This prevents test from moving too fast
        await this.page.waitForTimeout(500);
    }

    /**
     * Get the value of the submission link field
     *
     * Returns what's currently in the link field
     *
     * @returns The current value in the submission link field
     *
     * USAGE IN TEST:
     * const currentLink = await assignmentPage.getSubmissionLinkValue();
     * expect(currentLink).toBe('https://example.com');
     */
    async getSubmissionLinkValue(): Promise<string> {
        const value = await this.page.inputValue(AssignmentLocators.submissionLink);
        return value || '';
    }

    /**
     * Get the value of the description field
     *
     * Returns what's currently in the description field
     *
     * @returns The current value in the description field
     *
     * USAGE IN TEST:
     * const currentDesc = await assignmentPage.getDescriptionValue();
     * expect(currentDesc).toBe('My solution');
     */
    async getDescriptionValue(): Promise<string> {
        const value = await this.page.inputValue(AssignmentLocators.description);
        return value || '';
    }

    /**
     * Complete full workflow: fill form and submit
     *
     * This is a convenience method that does the entire flow
     *
     * @param link - The submission link
     * @param description - The description
     *
     * USAGE IN TEST:
     * await assignmentPage.submitAssignment('https://link.com', 'My work');
     */
    async submitAssignment(link: string, description: string) {
        // Fill the form
        await this.fillSubmissionForm(link, description);

        // Click submit button
        await this.clickSubmitButton();
    }

    /**
     * Submit empty form (no data filled)
     *
     * Useful for testing empty form submission
     *
     * USAGE IN TEST:
     * await assignmentPage.submitEmptyForm();
     */
    async submitEmptyForm() {
        await this.clickSubmitButton();
    }
}
