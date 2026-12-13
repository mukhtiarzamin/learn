export const ASSIGNMENT_CONFIG = {
  // Update URL and credentials/routes as needed
  assignmentUrl: 'https://demo.subexpert.com/Assignment/Submit',

  // Field names / labels / selectors (change only here)
  fields: {
    submissionLinkLabel: 'Submission Link',
    descriptionLabel: 'Description',
    submitButtonName: 'Submit',
  },

  // Expected messages / selectors
  messages: {
    successText: /submitted|success/i,
    requiredLinkError: /required|enter.*link|url/i,
    invalidUrlError: /valid.*url|invalid.*link|http/i,
    requiredDescriptionError: /description.*required|enter.*description/i,
    updatedText: /updated|resubmitted|success/i,
  },

  // Sample test data
  testData: {
    validLink: 'https://drive.google.com/file/d/sample-assignment-123/view',
    updatedLink: 'https://drive.google.com/file/d/updated-assignment-456/view',
    invalidLink: 'not-a-valid-url',
    validDescription: 'SQE Assignment 1 - Playwright test suite submission.',
    updatedDescription: 'SQE Assignment 1 - Updated link and description.',
  },
};