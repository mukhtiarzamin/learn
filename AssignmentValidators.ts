/**
 * AssignmentValidators.ts
 *
 * This file contains all the ASSERTIONS and VERIFICATIONS for the Assignment page.
 *
 * WHY THIS FILE EXISTS:
 * Instead of putting expect() statements in tests, we put them here.
 * This makes tests cleaner and more readable.
 * Tests just call these methods and get true/false results.
 *
 * RULE: This class should ONLY check things, never interact with the form.
 * Interactions go in the Page class.
 *
 * This follows the Page Object Model pattern - Validators layer.
 */

import { Page, expect } from '@playwright/test';
import { AssignmentLocators } from '../locators/AssignmentLocators';

export class AssignmentValidators {
    // Constructor - runs when you create a new AssignmentValidators
    constructor(private page: Page) {}

    /**
     * Check if the submission link field is visible
     *
     * @returns true if visible, false if not
     *
     * USAGE IN TEST:
     * const isVisible = await assignmentValidators.isSubmissionLinkFieldVisible();
     * expect(isVisible).toBe(true);
     */
    async isSubmissionLinkFieldVisible(): Promise<boolean> {
        const field = this.page.locator(AssignmentLocators.submissionLink);
        return await field.isVisible();
    }

    /**
     * Check if the description field is visible
     *
     * @returns true if visible, false if not
     *
     * USAGE IN TEST:
     * const isVisible = await assignmentValidators.isDescriptionFieldVisible();
     * expect(isVisible).toBe(true);
     */
    async isDescriptionFieldVisible(): Promise<boolean> {
        const field = this.page.locator(AssignmentLocators.description);
        return await field.isVisible();
    }

    /**
     * Check if the submit button is visible
     *
     * @returns true if visible, false if not
     *
     * USAGE IN TEST:
     * const isVisible = await assignmentValidators.isSubmitButtonVisible();
     * expect(isVisible).toBe(true);
     */
    async isSubmitButtonVisible(): Promise<boolean> {
        const button = this.page.locator(AssignmentLocators.submitButton);
        return await button.isVisible();
    }

    /**
     * Check if the submit button is enabled
     *
     * A disabled button cannot be clicked
     *
     * @returns true if enabled, false if disabled
     *
     * USAGE IN TEST:
     * const isEnabled = await assignmentValidators.isSubmitButtonEnabled();
     * expect(isEnabled).toBe(true);
     */
    async isSubmitButtonEnabled(): Promise<boolean> {
        const button = this.page.locator(AssignmentLocators.submitButton);
        return await button.isEnabled();
    }

    /**
     * Check if any validation error message is visible
     *
     * Shows when form has validation errors
     *
     * @returns true if error visible, false if not
     *
     * USAGE IN TEST:
     * const hasError = await assignmentValidators.isValidationErrorVisible();
     * expect(hasError).toBe(true);
     */
    async isValidationErrorVisible(): Promise<boolean> {
        const errorElement = this.page.locator(AssignmentLocators.validationSummary);
        return await errorElement.isVisible().catch(() => false);
    }

    /**
     * Get the text of the validation error message
     *
     * Returns what the error message says
     *
     * @returns The error message text
     *
     * USAGE IN TEST:
     * const errorText = await assignmentValidators.getValidationErrorText();
     * expect(errorText).toContain('required');
     */
    async getValidationErrorText(): Promise<string> {
        const errorElement = this.page.locator(AssignmentLocators.validationSummary);
        try {
            return await errorElement.textContent() || '';
        } catch {
            return '';
        }
    }

    /**
     * Check if success message is visible
     *
     * Shows when assignment submitted successfully
     *
     * @returns true if success message visible, false if not
     *
     * USAGE IN TEST:
     * const isSuccess = await assignmentValidators.isSuccessMessageVisible();
     * expect(isSuccess).toBe(true);
     */
    async isSuccessMessageVisible(): Promise<boolean> {
        const successElement = this.page.locator(AssignmentLocators.successMessage);
        return await successElement.isVisible().catch(() => false);
    }

    /**
     * Get the text of the success message
     *
     * Returns what the success message says
     *
     * @returns The success message text
     *
     * USAGE IN TEST:
     * const successText = await assignmentValidators.getSuccessMessageText();
     * expect(successText).toContain('submitted');
     */
    async getSuccessMessageText(): Promise<string> {
        const successElement = this.page.locator(AssignmentLocators.successMessage);
        try {
            return await successElement.textContent() || '';
        } catch {
            return '';
        }
    }

    /**
     * Check if the submission link field has an error message
     *
     * @returns true if field-specific error visible, false if not
     *
     * USAGE IN TEST:
     * const hasError = await assignmentValidators.isSubmissionLinkFieldErrorVisible();
     * expect(hasError).toBe(true);
     */
    async isSubmissionLinkFieldErrorVisible(): Promise<boolean> {
        const errorElement = this.page.locator(AssignmentLocators.submissionLinkError);
        return await errorElement.isVisible().catch(() => false);
    }

    /**
     * Check if the description field has an error message
     *
     * @returns true if field-specific error visible, false if not
     *
     * USAGE IN TEST:
     * const hasError = await assignmentValidators.isDescriptionFieldErrorVisible();
     * expect(hasError).toBe(true);
     */
    async isDescriptionFieldErrorVisible(): Promise<boolean> {
        const errorElement = this.page.locator(AssignmentLocators.descriptionError);
        return await errorElement.isVisible().catch(() => false);
    }

    /**
     * Check if the submission link field is empty
     *
     * @returns true if empty, false if has content
     *
     * USAGE IN TEST:
     * const isEmpty = await assignmentValidators.isSubmissionLinkFieldEmpty();
     * expect(isEmpty).toBe(true);
     */
    async isSubmissionLinkFieldEmpty(): Promise<boolean> {
        const field = this.page.locator(AssignmentLocators.submissionLink);
        const value = await field.inputValue().catch(() => '');
        return value.trim().length === 0;
    }

    /**
     * Check if the description field is empty
     *
     * @returns true if empty, false if has content
     *
     * USAGE IN TEST:
     * const isEmpty = await assignmentValidators.isDescriptionFieldEmpty();
     * expect(isEmpty).toBe(true);
     */
    async isDescriptionFieldEmpty(): Promise<boolean> {
        const field = this.page.locator(AssignmentLocators.description);
        const value = await field.inputValue().catch(() => '');
        return value.trim().length === 0;
    }

    /**
     * Get the placeholder text of the submission link field
     *
     * Some fields have hint text like "Enter URL here"
     *
     * @returns The placeholder text
     *
     * USAGE IN TEST:
     * const placeholder = await assignmentValidators.getSubmissionLinkPlaceholder();
     * expect(placeholder).toContain('link');
     */
    async getSubmissionLinkPlaceholder(): Promise<string> {
        const field = this.page.locator(AssignmentLocators.submissionLink);
        return await field.getAttribute('placeholder') || '';
    }

    /**
     * Get the placeholder text of the description field
     *
     * @returns The placeholder text
     *
     * USAGE IN TEST:
     * const placeholder = await assignmentValidators.getDescriptionPlaceholder();
     * expect(placeholder).toContain('description');
     */
    async getDescriptionPlaceholder(): Promise<string> {
        const field = this.page.locator(AssignmentLocators.description);
        return await field.getAttribute('placeholder') || '';
    }

    /**
     * Check if the page has a form
     *
     * Basic check that the assignment form exists
     *
     * @returns true if form exists, false if not
     *
     * USAGE IN TEST:
     * const hasForm = await assignmentValidators.isFormPresent();
     * expect(hasForm).toBe(true);
     */
    async isFormPresent(): Promise<boolean> {
        const form = this.page.locator(AssignmentLocators.assignmentForm);
        return await form.isVisible();
    }

    /**
     * Wait for and verify success message appears
     *
     * Useful for async operations where success takes a moment
     *
     * @param timeoutMs - How long to wait (milliseconds)
     * @returns true if success message appeared, false if timeout
     *
     * USAGE IN TEST:
     * const isSuccess = await assignmentValidators.waitForSuccessMessage(5000);
     * expect(isSuccess).toBe(true);
     */
    async waitForSuccessMessage(timeoutMs: number = 5000): Promise<boolean> {
        const successElement = this.page.locator(AssignmentLocators.successMessage);
        try {
            await successElement.waitFor({ state: 'visible', timeout: timeoutMs });
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Wait for and verify error message appears
     *
     * Useful for async operations where error takes a moment
     *
     * @param timeoutMs - How long to wait (milliseconds)
     * @returns true if error message appeared, false if timeout
     *
     * USAGE IN TEST:
     * const hasError = await assignmentValidators.waitForErrorMessage(5000);
     * expect(hasError).toBe(true);
     */
    async waitForErrorMessage(timeoutMs: number = 5000): Promise<boolean> {
        const errorElement = this.page.locator(AssignmentLocators.validationSummary);
        try {
            await errorElement.waitFor({ state: 'visible', timeout: timeoutMs });
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Verify the form state matches expected values
     *
     * Check multiple things at once
     *
     * @returns object with all field visibilities
     *
     * USAGE IN TEST:
     * const state = await assignmentValidators.getFormState();
     * expect(state.linkFieldVisible).toBe(true);
     * expect(state.submitButtonEnabled).toBe(true);
     */
    async getFormState() {
        return {
            linkFieldVisible: await this.isSubmissionLinkFieldVisible(),
            descriptionFieldVisible: await this.isDescriptionFieldVisible(),
            submitButtonVisible: await this.isSubmitButtonVisible(),
            submitButtonEnabled: await this.isSubmitButtonEnabled(),
            formPresent: await this.isFormPresent(),
            hasError: await this.isValidationErrorVisible(),
            hasSuccess: await this.isSuccessMessageVisible()
        };
    }
}
