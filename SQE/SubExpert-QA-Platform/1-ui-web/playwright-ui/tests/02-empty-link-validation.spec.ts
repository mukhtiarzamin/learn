import { test, expect } from '@playwright/test';
import { ASSIGNMENT_CONFIG } from './assignment.locators';

const { assignmentUrl, fields, messages, testData } = ASSIGNMENT_CONFIG;

test('shows validation error when submission link is empty', async ({ page }) => {
  await page.goto(assignmentUrl);

  await page.getByLabel(fields.submissionLinkLabel).fill('');
  await page.getByLabel(fields.descriptionLabel).fill(testData.validDescription);
  await page.getByRole('button', { name: fields.submitButtonName }).click();

  await expect(page.getByText(messages.requiredLinkError)).toBeVisible();
});