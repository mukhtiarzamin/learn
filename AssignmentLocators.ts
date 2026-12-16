/**
 * AssignmentLocators.ts
 *
 * This file contains all CSS selectors for the Assignment Submission page.
 *
 * WHY THIS FILE EXISTS:
 * When the website's HTML structure changes, you only need to update selectors here.
 * All test files will automatically use the updated selectors.
 *
 * This follows the Page Object Model pattern - Locators layer.
 */

export const AssignmentLocators = {
    // Input field for assignment submission link (URL to cloud storage)
    // This is a text input field where students paste their Dropbox/Google Drive links
    submissionLink: '#SubmissionLink',

    // Textarea for assignment description
    // This is where students write what they're submitting
    description: '#Description',

    // Submit button to submit the assignment
    // This button sends the form data to the server
    submitButton: 'button[type="submit"]',

    // Error message container
    // Shows validation errors if something is wrong with the input
    // Can be one of several error classes depending on the error type
    validationSummary: '.validation-summary-errors, .alert-danger, [role="alert"]',

    // Success message container
    // Shows when assignment is submitted successfully
    successMessage: '.alert-success, .alert-info',

    // Individual error messages for specific fields
    // Shows when a particular field has validation error
    submissionLinkError: '#SubmissionLink ~ span.field-validation-error',
    descriptionError: '#Description ~ span.field-validation-error',

    // Form element
    // The entire form wrapper
    assignmentForm: 'form'
};
